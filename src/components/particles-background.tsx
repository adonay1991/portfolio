"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ count = 3500 }) {
	const mesh = useRef<THREE.Points>(null);
	const light = useRef<THREE.PointLight>(null);
	const [isPaused, setIsPaused] = useState(false);
	const { viewport } = useThree();

	const particles = useMemo(() => {
		const temp = new Float32Array(count * 3);
		for (let i = 0; i < count; i++) {
			const i3 = i * 3;
			const radius = Math.random() * 12;
			const theta = Math.random() * 2 * Math.PI;
			const phi = Math.random() * Math.PI;

			// Distribución esférica con más densidad en el centro usando una curva exponencial
			const density = Math.pow(Math.random(), 2); // Concentra más partículas hacia el centro
			temp[i3] = radius * Math.sin(phi) * Math.cos(theta) * density;
			temp[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * density;
			temp[i3 + 2] = radius * Math.cos(phi) * density;
		}
		return temp;
	}, [count]);

	// Seguimiento del mouse
	const mouse = useRef({ x: 0, y: 0 });
	const target = useRef({ x: 0, y: 0 });
	const windowSize = useRef({ width: 0, height: 0 });

	useFrame((state) => {
		if (isPaused) return;

		const time = state.clock.getElapsedTime();

		// Actualizar posición objetivo basada en el mouse
		target.current.x += (mouse.current.x - target.current.x) * 0.1;
		target.current.y += (mouse.current.y - target.current.y) * 0.1;

		if (mesh.current) {
			// Rotación suave influenciada por el mouse
			mesh.current.rotation.x =
				Math.sin(time * 0.1) * 0.2 + target.current.y * 0.2;
			mesh.current.rotation.y = time * 0.05 + target.current.x * 0.2;
		}

		if (light.current) {
			// Movimiento de luz influenciado por el mouse
			light.current.position.x =
				Math.sin(time * 0.6) * 5 + target.current.x * 2;
			light.current.position.y =
				Math.cos(time * 0.4) * 5 + target.current.y * 2;
			light.current.position.z = Math.sin(time * 0.3) * 3;

			light.current.intensity = 8 + Math.sin(time) * 2;
		}
	});

	// Manejador de movimiento del mouse
	const handleMouseMove = (event: THREE.Event) => {
		mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
		mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
	};

	// Manejador de clic para pausar/reanudar
	const handleClick = () => {
		setIsPaused(!isPaused);
	};

	return (
		<>
			<pointLight ref={light} distance={50} intensity={8} color="#00FF94" />
			<points ref={mesh} onClick={handleClick} onPointerMove={handleMouseMove}>
				<bufferGeometry>
					<bufferAttribute
						attach="attributes-position"
						count={particles.length / 3}
						array={particles}
						itemSize={3}
					/>
				</bufferGeometry>
				<pointsMaterial
					size={0.025}
					sizeAttenuation
					transparent
					color="#00FF94"
					opacity={0.65}
					blending={THREE.AdditiveBlending}
				/>
			</points>
			<ambientLight intensity={0.1} />
		</>
	);
}

export default function ParticlesBackground() {
	return (
		<div className="absolute inset-0">
			<Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
				<Particles />
			</Canvas>
		</div>
	);
}
