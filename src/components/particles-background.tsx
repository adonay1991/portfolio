"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

function Particles({
	count = 5000,
	isPaused,
}: { count?: number; isPaused: boolean }) {
	const mesh = useRef<THREE.Points>(null);
	const light = useRef<THREE.PointLight>(null);

	const particles = useMemo(() => {
		const temp = new Float32Array(count * 3);
		const colors = new Float32Array(count * 3);
		const sizes = new Float32Array(count);

		for (let i = 0; i < count; i++) {
			const i3 = i * 3;
			const radius = Math.random() * 15;
			const theta = Math.random() * 2 * Math.PI;
			const phi = Math.random() * Math.PI;

			// Distribución esférica con más densidad en el centro
			const density = Math.random() ** 3; // Más concentración en el centro
			temp[i3] = radius * Math.sin(phi) * Math.cos(theta) * density;
			temp[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * density;
			temp[i3 + 2] = radius * Math.cos(phi) * density;

			// Color variation
			const mixAmount = Math.random() * 0.2;
			colors[i3] = 0; // R
			colors[i3 + 1] = 1 - mixAmount; // G
			colors[i3 + 2] = 0.58 + mixAmount * 0.42; // B

			// Size variation
			sizes[i] = Math.random() * 0.015 + 0.005;
		}
		return { positions: temp, colors, sizes };
	}, [count]);

	// Seguimiento del mouse con efecto de inercia
	const mouse = useRef({ x: 0, y: 0, velocity: { x: 0, y: 0 } });
	const target = useRef({ x: 0, y: 0 });
	const lastTime = useRef(0);

	useFrame((state) => {
		if (isPaused) return;

		const time = state.clock.getElapsedTime();
		const deltaTime = time - lastTime.current;
		lastTime.current = time;

		// Actualizar velocidad y posición con inercia
		const easing = 0.05;
		mouse.current.velocity.x = (target.current.x - mouse.current.x) * easing;
		mouse.current.velocity.y = (target.current.y - mouse.current.y) * easing;
		mouse.current.x += mouse.current.velocity.x;
		mouse.current.y += mouse.current.velocity.y;

		if (mesh.current) {
			// Rotación suave con inercia
			mesh.current.rotation.x =
				Math.sin(time * 0.1) * 0.2 + mouse.current.y * 0.3;
			mesh.current.rotation.y = time * 0.05 + mouse.current.x * 0.3;

			// Efecto de "respiración" sutil
			const breathe = Math.sin(time * 0.5) * 0.02 + 1;
			mesh.current.scale.set(breathe, breathe, breathe);

			// Ondulación de partículas
			const positions = mesh.current.geometry.attributes.position.array;
			for (let i = 0; i < positions.length; i += 3) {
				const x = positions[i];
				const y = positions[i + 1];
				const z = positions[i + 2];
				const distance = Math.sqrt(x * x + y * y + z * z);

				positions[i + 1] += Math.sin(time * 0.5 + distance * 0.5) * 0.02;
			}
			mesh.current.geometry.attributes.position.needsUpdate = true;
		}

		if (light.current) {
			// Movimiento de luz más dinámico
			light.current.position.x = Math.sin(time * 0.6) * 5 + mouse.current.x * 3;
			light.current.position.y = Math.cos(time * 0.4) * 5 + mouse.current.y * 3;
			light.current.position.z = Math.sin(time * 0.3) * 3;

			// Intensidad que responde al movimiento
			const movement =
				Math.abs(mouse.current.velocity.x) + Math.abs(mouse.current.velocity.y);
			light.current.intensity = 8 + Math.sin(time) * 2 + movement * 5;
		}
	});

	const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
		const x = event.pointer.x * 2 - 1;
		const y = -(event.pointer.y * 2) + 1;
		target.current = { x, y };
	};

	return (
		<>
			<pointLight ref={light} distance={50} intensity={8} color="#00FF94" />
			<points ref={mesh} onPointerMove={handlePointerMove}>
				<bufferGeometry>
					<bufferAttribute
						attach="attributes-position"
						count={particles.positions.length / 3}
						array={particles.positions}
						itemSize={3}
					/>
					<bufferAttribute
						attach="attributes-color"
						count={particles.colors.length / 3}
						array={particles.colors}
						itemSize={3}
					/>
				</bufferGeometry>
				<pointsMaterial
					vertexColors
					size={0.02}
					sizeAttenuation
					transparent
					opacity={0.75}
					blending={THREE.AdditiveBlending}
				/>
			</points>
			<ambientLight intensity={0.1} />
		</>
	);
}

export default function ParticlesBackground() {
	const [isPaused, setIsPaused] = useState(false);

	const handleKeyDown = (event: React.KeyboardEvent) => {
		if (event.key === " " || event.key === "Enter") {
			setIsPaused(!isPaused);
		}
	};

	const handleClick = () => {
		setIsPaused(!isPaused);
	};

	return (
		<button
			type="button"
			className="absolute inset-0 w-full h-full border-none bg-transparent p-0 m-0"
			onClick={handleClick}
			onKeyDown={handleKeyDown}
			aria-label="Interactive particle field"
			aria-pressed={isPaused}
		>
			<Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
				<Particles isPaused={isPaused} />
			</Canvas>
		</button>
	);
}
