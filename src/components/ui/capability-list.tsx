import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";

interface CapabilityListProps {
	items: Array<{
		name: string;
		description?: string;
	}>;
	baseDelay?: number;
}

export default function CapabilityList({
	items,
	baseDelay = 0,
}: CapabilityListProps) {
	return (
		<div className="space-y-4">
			{items.map((item, index) => (
				<motion.div
					key={item.name}
					initial={{ opacity: 0, x: -20 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true }}
					transition={{
						duration: 0.4,
						delay: baseDelay + index * 0.1,
					}}
				>
					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger asChild>
								<div className="flex items-center gap-2 text-gray-400 group cursor-pointer">
									<div className="relative flex h-2 w-2">
										<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent/30 opacity-75 group-hover:opacity-100" />
										<span className="relative inline-flex rounded-full h-2 w-2 bg-accent group-hover:bg-accent/80" />
									</div>
									<span className="group-hover:text-white transition-colors duration-300">
										{item.name}
									</span>
								</div>
							</TooltipTrigger>
							{item.description && (
								<TooltipContent side="right" className="max-w-xs">
									<p>{item.description}</p>
								</TooltipContent>
							)}
						</Tooltip>
					</TooltipProvider>
					{index < items.length - 1 && (
						<Separator className="my-4 bg-accent/10" />
					)}
				</motion.div>
			))}
		</div>
	);
}
