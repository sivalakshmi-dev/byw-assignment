"use client";
import { motion } from "framer-motion";

export default function About() {
    return (
        <motion.section
            id="about"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
        >
            <h2>About Us</h2>
            <p>
                We specialize in creating elegant and functional web experiences with
                modern UI/UX principles and smooth scrolling interactions.
            </p>
        </motion.section>
    );
}
