// "use client";
// import { motion } from "framer-motion";

// export default function Projects() {
//     return (
//         <motion.section
//             id="projects"
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//         >
//             <h2>Featured Projects</h2>
//             <p>
//                 A showcase of premium landing pages and modern digital experiences we
//                 have built.
//             </p>
//         </motion.section>
//     );
// }























"use client";
import { motion } from "framer-motion";

const projects = [
    {
        title: "Minimalist Interior",
        category: "Design / Architecture",
        img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Digital Ecosystem",
        category: "Development",
        img: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Brand Identity",
        category: "Branding",
        img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
    }
];

export default function Projects() {
    return (
        <section id="projects" style={{ padding: '120px 10%' }}>
            <h2 style={{ marginBottom: '50px', fontSize: '2.5rem', fontWeight: '600' }}>Featured Projects</h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '40px'
            }}>
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        style={{ cursor: 'pointer' }}
                    >
                        {/* Image Container */}
                        <div style={{
                            width: '100%',
                            height: '450px',
                            overflow: 'hidden',
                            borderRadius: '0px', // Keus లాగా షార్ప్ ఎడ్జెస్ కోసం 0px వాడండి
                            marginBottom: '20px',
                            position: 'relative',
                            backgroundColor: '#000' // ఇమేజ్ లోడ్ అయ్యే వరకు బ్లాక్ కనిపిస్తుంది
                        }}>
                            <motion.img
                                src={project.img}
                                alt={project.title}
                                whileHover={{ scale: 1.1, filter: 'brightness(1)' }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    filter: 'brightness(0.7)', // డీఫాల్ట్ గా కొంచెం డార్క్ గా ఉంటుంది
                                }}
                            />
                        </div>

                        {/* Text Content */}
                        <p style={{
                            fontSize: '0.8rem',
                            color: '#888',
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                            margin: '0'
                        }}>
                            {project.category}
                        </p>
                        <h3 style={{
                            marginTop: '10px',
                            fontSize: '1.4rem',
                            fontWeight: '500'
                        }}>
                            {project.title}
                        </h3>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}