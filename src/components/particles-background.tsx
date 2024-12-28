"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type * as THREE from "three";

function Particles({ count = 1000 }) {
	const mesh = useRef<THREE.Points>(null);
	const light = useRef<THREE.PointLight>(null);

	const particles = useMemo(() => {
		const temp = new Float32Array(count * 3);
		for (let i = 0; i < count; i++) {
			const i3 = i * 3;
			temp[i3] = (Math.random() - 0.5) * 20;
			temp[i3 + 1] = (Math.random() - 0.5) * 20;
			temp[i3 + 2] = (Math.random() - 0.5) * 20;
		}
		return temp;
	}, [count]);

	useFrame((state) => {
		const time = state.clock.getElapsedTime();

		if (mesh.current) {
			mesh.current.rotation.x = time * 0.05;
			mesh.current.rotation.y = time * 0.075;
		}

		if (light.current) {
			light.current.position.x = Math.sin(time) * 3;
			light.current.position.y = Math.cos(time) * 3;
		}
	});

	return (
		<>
			<pointLight ref={light} distance={40} intensity={8} color="#00FF94" />
			<points ref={mesh}>
				<bufferGeometry>
					<bufferAttribute
						attach="attributes-position"
						count={particles.length / 3}
						array={particles}
						itemSize={3}
					/>
				</bufferGeometry>
				<pointsMaterial
					size={0.05}
					sizeAttenuation
					transparent
					color="#00FF94"
					opacity={0.5}
				/>
			</points>
		</>
	);
}

export default function ParticlesBackground() {
	return (
		<div className="absolute inset-0">
			<Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
				<Particles />
			</Canvas>
		</div>
	);
}
