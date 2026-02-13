// "use client";
// import { motion } from "framer-motion";

// export default function Services() {
//     return (
//         <motion.section
//             id="services"
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//         >
//             <h2>Our Services</h2>
//             <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
//                 {["Design", "Development", "Branding"].map((service) => (
//                     <div
//                         key={service}
//                         style={{
//                             flex: "1",
//                             minWidth: "200px",
//                             padding: "20px",
//                             border: "1px solid #eee",
//                             borderRadius: "12px",
//                         }}
//                     >
//                         <h3>{service}</h3>
//                         <p>High quality {service.toLowerCase()} solutions.</p>
//                     </div>
//                 ))}
//             </div>
//         </motion.section>
//     );
// }






















export default function Services() {
    const services = [
        { title: "Design", desc: "High-quality design solutions." },
        { title: "Development", desc: "Robust development services." },
        { title: "Branding", desc: "Unique branding identities." }
    ];

    return (
        <section id="services">
            <h2>Our Services</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' }}>
                {services.map((s, i) => (
                    <div key={i} style={{ borderTop: '1px solid #ddd', paddingTop: '20px' }}>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}