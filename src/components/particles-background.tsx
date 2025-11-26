"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

function Particles({
	count = 3000, // Reducido desde 5000 para mejor rendimiento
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

			// Distribución más amplia en el espacio de la pantalla
			// Usamos coordenadas cartesianas para mejor control del área visible
			const spreadX = 40; // Ancho total de distribución
			const spreadY = 25; // Alto total de distribución
			const spreadZ = 15; // Profundidad

			// Mezcla de distribución uniforme y gaussiana para efecto natural
			const useGaussian = Math.random() > 0.3;

			if (useGaussian) {
				// Distribución gaussiana para el núcleo central (más denso)
				const gaussianX = (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
				const gaussianY = (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
				temp[i3] = gaussianX * spreadX * 0.8;
				temp[i3 + 1] = gaussianY * spreadY * 0.8;
			} else {
				// Distribución uniforme para partículas externas
				temp[i3] = (Math.random() - 0.5) * spreadX;
				temp[i3 + 1] = (Math.random() - 0.5) * spreadY;
			}
			temp[i3 + 2] = (Math.random() - 0.5) * spreadZ;

			const mixAmount = Math.random() * 0.2;
			colors[i3] = 0; // R
			colors[i3 + 1] = 1 - mixAmount; // G
			colors[i3 + 2] = 0.58 + mixAmount * 0.42; // B

			sizes[i] = Math.random() * 0.015 + 0.005;
		}
		return { positions: temp, colors, sizes };
	}, [count]);

	const mouse = useRef({ x: 0, y: 0, velocity: { x: 0, y: 0 } });
	const target = useRef({ x: 0, y: 0 });
	const lastTime = useRef(0);
    const frameCount = useRef(0);

	useFrame((state) => {
		if (isPaused) return;

		const time = state.clock.getElapsedTime();
		const deltaTime = time - lastTime.current;
		lastTime.current = time;
        frameCount.current += 1;

		const easing = 0.05;
		mouse.current.velocity.x = (target.current.x - mouse.current.x) * easing;
		mouse.current.velocity.y = (target.current.y - mouse.current.y) * easing;
		mouse.current.x += mouse.current.velocity.x;
		mouse.current.y += mouse.current.velocity.y;

		if (mesh.current) {
			mesh.current.rotation.x =
				Math.sin(time * 0.1) * 0.2 + mouse.current.y * 0.3;
			mesh.current.rotation.y = time * 0.05 + mouse.current.x * 0.3;

			const breathe = Math.sin(time * 0.5) * 0.02 + 1;
			mesh.current.scale.set(breathe, breathe, breathe);

			// Optimización: actualizamos la posición solo cada 3 frames
            if (frameCount.current % 3 === 0) {
                const positions = mesh.current.geometry.attributes.position.array as Float32Array;
                // Solo procesamos 1/3 de las partículas por frame para reducir la carga
                for (let i = 0; i < positions.length; i += 9) {
                    const x = positions[i];
                    const y = positions[i + 1];
                    const z = positions[i + 2];
                    const distance = Math.sqrt(x * x + y * y + z * z);

                    // Reducimos la magnitud del efecto para mejorar rendimiento
                    positions[i + 1] += Math.sin(time * 0.5 + distance * 0.5) * 0.01;
                }
                mesh.current.geometry.attributes.position.needsUpdate = true;
            }
		}

		if (light.current) {
			// Reducimos frecuencia de actualización de la luz para mejor rendimiento
            if (frameCount.current % 2 === 0) {
                light.current.position.x = Math.sin(time * 0.6) * 5 + mouse.current.x * 3;
                light.current.position.y = Math.cos(time * 0.4) * 5 + mouse.current.y * 3;
                light.current.position.z = Math.sin(time * 0.3) * 3;

                const movement =
                    Math.abs(mouse.current.velocity.x) + Math.abs(mouse.current.velocity.y);
                light.current.intensity = 8 + Math.sin(time) * 2 + movement * 5;
            }
		}
	});

	const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
		const x = event.pointer.x;
		const y = event.pointer.y;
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
						args={[particles.positions, 3]}
					/>
					<bufferAttribute
						attach="attributes-color"
						count={particles.colors.length / 3}
						array={particles.colors}
						itemSize={3}
						args={[particles.colors, 3]}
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
			<Canvas
				camera={{ position: [0, 0, 20], fov: 60 }}
				style={{ width: '100%', height: '100%' }}
			>
				<Particles isPaused={isPaused} />
			</Canvas>
		</button>
	);
}