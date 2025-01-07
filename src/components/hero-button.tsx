import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface HeroButtonProps {
	href?: string;
	primary?: boolean;
	children: ReactNode;
}

export default function HeroButton({
	href = "#",
	primary,
	children,
}: HeroButtonProps) {
	const baseClasses =
		"group relative inline-flex items-center px-6 py-3 rounded-full transition-all duration-500";
	const variantClasses = primary
		? "bg-[#212427] text-white hover:bg-[#2A2F33]"
		: "border border-gray-700 text-white hover:border-accent hover:text-accent";

	const ButtonContent = () => (
		<motion.div className="relative flex items-center">
			<span>{children}</span>
			{primary ? (
				<motion.svg
					className="ml-2 w-4 h-4"
					initial={{ x: 0 }}
					animate={{ x: [0, 4, 0] }}
					transition={{
						duration: 1.5,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeInOut",
					}}
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					aria-hidden="true"
				>
					<motion.path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M17 8l4 4m0 0l-4 4m4-4H3"
						initial={{ pathLength: 0 }}
						animate={{ pathLength: 1 }}
						transition={{
							duration: 0.5,
							ease: "easeInOut",
						}}
					/>
				</motion.svg>
			) : (
				<motion.svg
					className="ml-2 w-4 h-4 opacity-0 group-hover:opacity-100"
					initial={{ x: -10, opacity: 0 }}
					whileHover={{ x: 0, opacity: 1 }}
					transition={{ duration: 0.3 }}
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					aria-hidden="true"
				>
					<motion.path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M9 5l7 7-7 7"
						initial={{ pathLength: 0 }}
						animate={{ pathLength: 1 }}
						transition={{
							duration: 0.5,
							ease: "easeInOut",
						}}
					/>
				</motion.svg>
			)}
		</motion.div>
	);

	const Wrapper = ({ children }: { children: ReactNode }) => (
		<motion.div
			whileHover={{ scale: 1.02 }}
			whileTap={{ scale: 0.98 }}
			className="relative"
		>
			{children}
			{/* Hover Shadow Effect */}
			<motion.div
				className="absolute inset-0 rounded-full"
				initial={{ boxShadow: "0 0 0 0 rgba(0,0,0,0)" }}
				whileHover={{
					boxShadow: primary
						? "0 8px 30px rgba(0,0,0,0.3)"
						: "0 8px 20px rgba(0,0,0,0.2)",
				}}
				transition={{ duration: 0.3 }}
			/>
		</motion.div>
	);

	return (
		<Wrapper>
			<Link href={href} className={`${baseClasses} ${variantClasses}`}>
				{/* Button Background Glow Effect */}
				<motion.div
					className="absolute inset-0 rounded-full bg-accent/20 blur-xl"
					initial={{ opacity: 0, scale: 0.8 }}
					whileHover={{ opacity: 0.5, scale: 1.2 }}
					transition={{ duration: 0.3 }}
				/>
				<ButtonContent />
			</Link>
		</Wrapper>
	);
}
