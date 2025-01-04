import { motion, useScroll, useTransform } from "framer-motion";

interface DynamicBackgroundProps {
	className?: string;
}

export default function DynamicBackground({
	className = "",
}: DynamicBackgroundProps) {
	const { scrollY } = useScroll();
	const backgroundY = useTransform(scrollY, [0, 1000], [0, 200]);
	const particlesY = useTransform(scrollY, [0, 1000], [0, -100]);

	// Generate unique keys for particles
	const particles = Array.from({ length: 20 }, (_, i) => ({
		id: `particle-${i}-${Math.random()}`,
		size: Math.random() * 4 + 2,
		left: Math.random() * 100,
		top: Math.random() * 100,
		duration: Math.random() * 10 + 10,
	}));

	return (
		<div className={`absolute inset-0 overflow-hidden ${className}`}>
			{/* Parallax Grid */}
			<motion.div className="absolute inset-0" style={{ y: backgroundY }}>
				<div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
				<div className="absolute inset-0 bg-[url('/grid.svg')] bg-repeat opacity-5" />
			</motion.div>

			{/* Floating Particles */}
			<motion.div className="absolute inset-0" style={{ y: particlesY }}>
				{particles.map((particle) => (
					<div
						key={particle.id}
						className="absolute rounded-full bg-accent/10"
						style={{
							width: `${particle.size}px`,
							height: `${particle.size}px`,
							left: `${particle.left}%`,
							top: `${particle.top}%`,
							animation: `float ${particle.duration}s linear infinite`,
						}}
					/>
				))}
			</motion.div>

			{/* Gradient Overlay */}
			<div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A]" />
		</div>
	);
}
