// "use client";
// import { motion } from "framer-motion";

// export default function Hero() {
//     return (
//         <section
//             style={{
//                 height: "90vh",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 gap: "40px",
//             }}
//         >
//             <motion.div
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8 }}
//             >
//                 <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
//                     Building Modern Experiences for the Future
//                 </h1>
//                 <p style={{ maxWidth: "500px" }}>
//                     We create premium digital solutions with clean design, smooth
//                     animations, and responsive layouts inspired by modern architecture
//                     brands like Keus.
//                 </p>
//                 <button
//                     style={{
//                         marginTop: "20px",
//                         padding: "12px 24px",
//                         border: "none",
//                         background: "#111",
//                         color: "#fff",
//                         cursor: "pointer",
//                     }}
//                 >
//                     Get Started
//                 </button>
//             </motion.div>

//             <motion.div
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.8 }}
//                 style={{
//                     width: "400px",
//                     height: "400px",
//                     background: "#f5f5f5",
//                     borderRadius: "20px",
//                 }}
//             />
//         </section>
//     );
// }













"use client";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section
            style={{
                height: "90vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "40px",
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
                    Building Modern Experiences for the Future
                </h1>
                <p style={{ maxWidth: "500px" }}>
                    We create premium digital solutions with clean design, smooth
                    animations, and responsive layouts inspired by modern architecture
                    brands like Keus.
                </p>
                <button
                    style={{
                        marginTop: "20px",
                        padding: "12px 24px",
                        border: "none",
                        background: "#111",
                        color: "#fff",
                        cursor: "pointer",
                    }}
                >
                    Get Started
                </button>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                style={{
                    width: "400px",
                    height: "400px",
                    background: "#f5f5f5",
                    borderRadius: "20px",
                }}
            />
        </section>
    );
}
