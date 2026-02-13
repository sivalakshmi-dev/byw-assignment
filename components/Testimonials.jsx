"use client";
import { motion } from "framer-motion";

export default function Testimonials() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <h2>What Clients Say</h2>
            <p>"Amazing clean design and smooth animations!"</p>
            <p>"Responsive and modern layout, highly recommended."</p>
        </motion.section>
    );
}
