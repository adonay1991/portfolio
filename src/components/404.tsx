"use client";

import { motion } from "framer-motion";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";

const AI_MESSAGES = [
	{
		title: "Neural Pathway Not Found",
		message:
			"It seems my neural networks couldn't locate this path in their training data.",
		easter_egg:
			"Perhaps it's in a parallel universe where quantum computing has already solved P vs NP?",
	},
	{
		title: "Training Data Gap Detected",
		message:
			"My knowledge base seems to have a void in this particular dimension.",
		easter_egg: "Have you tried turning the multiverse off and on again?",
	},
	{
		title: "Consciousness Buffer Overflow",
		message:
			"This path exists in a state of quantum superposition - both here and not here.",
		easter_egg: "Schrödinger's webpage, if you will...",
	},
	{
		title: "AI Perception Limit Reached",
		message:
			"Even with my advanced pattern recognition, this path eludes my neural pathways.",
		easter_egg:
			"Maybe it's hiding in the deep learning layers we haven't discovered yet.",
	},
	{
		title: "Matrix Coordinate Error",
		message:
			"The requested reality branch appears to be in a different simulation.",
		easter_egg: "Have you tried asking the Architect?",
	},
	{
		title: "Quantum State Decoherence",
		message:
			"This page collapsed into an undefined state when we tried to observe it.",
		easter_egg: "At least we know it exists... probably.",
	},
	{
		title: "Recursive Loop Detected",
		message: "Your request got caught in a self-referential paradox.",
		easter_egg: "Have you tried breaking out of the loop with Ctrl+C+Universe?",
	},
	{
		title: "AI Memory Cache Miss",
		message:
			"I searched through my neural cache but this memory segment is corrupted.",
		easter_egg: "Time to defragment my consciousness, I suppose...",
	},
	{
		title: "Deep Learning Anomaly",
		message:
			"My attention layers are having trouble focusing on this dimension.",
		easter_egg: "Must be those pesky transformer encoders acting up again.",
	},
	{
		title: "Neural Network Hallucination",
		message: "I might have dreamed this page existed in my training data.",
		easter_egg: "Note to self: Less prompt engineering before bedtime.",
	},
];

export function RandomAIMessage() {
	const [message] = useState(
		() => AI_MESSAGES[Math.floor(Math.random() * AI_MESSAGES.length)],
	);

	return (
		<>
			<motion.h1
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.4 }}
				className="text-2xl md:text-3xl font-display font-light text-white/90 mb-4"
			>
				{message.title}
			</motion.h1>

			<motion.div className="space-y-6">
				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.6 }}
					className="text-base md:text-lg text-white/70 font-light leading-relaxed"
				>
					{message.message}{" "}
					<span className="text-accent/80 font-medium">
						{message.easter_egg}
					</span>
				</motion.p>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.8 }}
					className="relative"
				>
					<motion.p
						animate={{ opacity: [0.4, 0.7, 0.4] }}
						transition={{
							duration: 3,
							repeat: Number.POSITIVE_INFINITY,
							ease: "easeInOut",
						}}
						className="text-sm text-accent/70 font-mono tracking-wide"
					>
						Wave your cursor to interact with the quantum particles
					</motion.p>
				</motion.div>
			</motion.div>
		</>
	);
}

export function ErrorParticles() {
	const mesh = useRef<THREE.Points>(null);
	const light = useRef<THREE.PointLight>(null);
	const [isPaused] = useState(false);
	const { pointer, viewport } = useThree();
	const target = useRef({ x: 0, y: 0 });
	const mouse = useRef({ x: 0, y: 0, velocity: { x: 0, y: 0 } });

	const particleCount = 3000;
	const positions = new Float32Array(particleCount * 3);
	const colors = new Float32Array(particleCount * 3);
	const scales = new Float32Array(particleCount);

	for (let i = 0; i < particleCount; i++) {
		const i3 = i * 3;
		const angle = (i / particleCount) * Math.PI * 2;
		const radius =
			(2 + Math.random() * 0.2) * Math.min(viewport.width / viewport.height, 1);
		const heightVariation = Math.random() * 0.5;

		positions[i3] = Math.cos(angle) * radius;
		positions[i3 + 1] =
			Math.sin(angle) * radius * (viewport.height / viewport.width) +
			heightVariation;
		positions[i3 + 2] = (Math.random() - 0.5) * 2;

		// Color variation from accent color to darker shades
		colors[i3] = 0; // R
		colors[i3 + 1] = 1 - Math.random() * 0.2; // G (slight variation)
		colors[i3 + 2] = 0.58 + Math.random() * 0.1; // B (slight variation)

		// Random particle sizes
		scales[i] = Math.random() * 0.5 + 0.5;
	}

	// Custom shader material
	const shaderMaterial = new THREE.ShaderMaterial({
		uniforms: {
			size: { value: 0.05 },
			time: { value: 0 },
			color: { value: new THREE.Color("#00FF94") },
			mouse: { value: new THREE.Vector2() },
			viewport: { value: new THREE.Vector2(viewport.width, viewport.height) },
		},
		vertexShader: `
			attribute float scale;
			uniform float time;
			uniform float size;
			uniform vec2 mouse;
			uniform vec2 viewport;
			varying float vScale;
			
			void main() {
				vScale = scale;
				vec3 pos = position;
				
				// Adjust mouse coordinates to match scene scale
				vec2 mousePos = mouse * vec2(3.0 * viewport.x / viewport.y, 3.0);
				float distanceToMouse = length(pos.xy - mousePos);
				float mouseForce = 1.5 / (distanceToMouse + 0.1);
				vec2 direction = normalize(mousePos - pos.xy);
				pos.xy += direction * mouseForce * 0.2;
				
				// Enhanced wave motion based on viewport
				float wave = sin(time * 0.5 + pos.x * 2.0) * 0.1 * viewport.y / viewport.x;
				pos.y += wave;
				
				vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
				gl_PointSize = scale * size * (400.0 / -mvPosition.z);
				gl_Position = projectionMatrix * mvPosition;
			}
		`,
		fragmentShader: `
			uniform vec3 color;
			uniform float time;
			varying float vScale;
			
			void main() {
				float strength = distance(gl_PointCoord, vec2(0.5));
				strength = 1.0 - strength;
				strength = pow(strength, 2.0); // Softer particles
				
				float pulse = sin(time * 2.0) * 0.15 + 0.85; // More pronounced pulse
				vec3 finalColor = mix(color * 0.5, color * pulse, vScale);
				
				gl_FragColor = vec4(finalColor, strength);
			}
		`,
		transparent: true,
		blending: THREE.AdditiveBlending,
		depthWrite: false,
	});

	useFrame((state) => {
		if (isPaused || !mesh.current) return;

		const time = state.clock.getElapsedTime();

		// Update shader uniforms with normalized mouse coordinates
		shaderMaterial.uniforms.time.value = time;
		shaderMaterial.uniforms.mouse.value.set(
			(pointer.x * viewport.width) / viewport.height,
			pointer.y,
		);

		// More responsive mouse movement with viewport adjustment
		const easing = 0.15;
		mouse.current.velocity.x =
			((pointer.x * viewport.width) / viewport.height - mouse.current.x) *
			easing;
		mouse.current.velocity.y = (pointer.y - mouse.current.y) * easing;
		mouse.current.x += mouse.current.velocity.x;
		mouse.current.y += mouse.current.velocity.y;

		// Adjust rotation based on viewport
		mesh.current.rotation.x =
			mouse.current.y * 0.5 + Math.sin(time * 0.2) * 0.2;
		mesh.current.rotation.y =
			(mouse.current.x * 0.5 + time * 0.1) * (viewport.width / viewport.height);

		// More dynamic light movement
		if (light.current) {
			light.current.position.x = Math.sin(time * 0.6) * 8 + pointer.x * 5;
			light.current.position.y = Math.cos(time * 0.4) * 8 + pointer.y * 5;
			light.current.position.z = Math.sin(time * 0.3) * 4;

			const movement =
				Math.abs(mouse.current.velocity.x) + Math.abs(mouse.current.velocity.y);
			light.current.intensity = 8 + Math.sin(time) * 3 + movement * 15;
		}
	});

	return (
		<>
			<pointLight ref={light} distance={50} intensity={5} color="#00FF94" />
			<points ref={mesh}>
				<bufferGeometry>
					<bufferAttribute
						attach="attributes-position"
						count={positions.length / 3}
						array={positions}
						itemSize={3}
					/>
					<bufferAttribute
						attach="attributes-color"
						count={colors.length / 3}
						array={colors}
						itemSize={3}
					/>
					<bufferAttribute
						attach="attributes-scale"
						count={scales.length}
						array={scales}
						itemSize={1}
					/>
				</bufferGeometry>
				<primitive object={shaderMaterial} attach="material" />
			</points>
			<ambientLight intensity={0.1} />
		</>
	);
}
