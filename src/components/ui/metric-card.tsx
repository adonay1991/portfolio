import { motion } from "framer-motion";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";

interface MetricCardProps {
	label: string;
	value: string;
	description?: string;
	delay?: number;
}

export default function MetricCard({
	label,
	value,
	description,
	delay = 0,
}: MetricCardProps) {
	return (
		<TooltipProvider>
			<Tooltip>
				<TooltipTrigger asChild>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.4, delay }}
						className="relative group cursor-pointer"
					>
						<div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-lg" />
						<div className="relative p-4 rounded-lg border border-transparent group-hover:border-accent/30 transition-all duration-300">
							<h4 className="text-sm text-gray-400 mb-1 capitalize">{label}</h4>
							<p className="text-2xl font-display text-white group-hover:text-accent transition-colors duration-300">
								{value}
							</p>
						</div>
					</motion.div>
				</TooltipTrigger>
				{description && (
					<TooltipContent side="top" className="max-w-xs">
						<p>{description}</p>
					</TooltipContent>
				)}
			</Tooltip>
		</TooltipProvider>
	);
}
