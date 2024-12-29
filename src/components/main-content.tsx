import { motion } from "framer-motion";
import ExpertiseOverview from "./expertise-overview";
import ValueProposition from "./value-proposition";

export default function MainContent() {
	return (
		<section className="py-24 bg-[#0A0A0A]">
			<div className="container">
				<motion.div
					initial="initial"
					whileInView="animate"
					viewport={{ once: true, margin: "-50px" }}
					className="space-y-32"
				>
					<ExpertiseOverview />
					<ValueProposition />
				</motion.div>
			</div>
		</section>
	);
}
