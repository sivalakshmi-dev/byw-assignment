// export default function Navbar() {
//     return (
//         <nav
//             style={{
//                 padding: "20px 10%",
//                 display: "flex",
//                 justifyContent: "space-between",
//                 position: "sticky",
//                 top: 0,
//                 background: "#fff",
//                 borderBottom: "1px solid #eee",
//                 zIndex: 10,
//             }}
//         >
//             <h3>BYW</h3>
//             <div style={{ display: "flex", gap: "20px" }}>
//                 <a href="#about">About</a>
//                 <a href="#services">Services</a>
//                 <a href="#projects">Projects</a>
//                 <a href="#contact">Contact</a>
//             </div>
//         </nav>
//     );
// }



















export default function Navbar() {
    return (
        <nav style={{
            position: 'sticky',
            top: 0,
            background: 'rgba(255, 255, 255, 0.7)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            justifyContent: 'space-between',
            padding: '20px 10%',
            zIndex: 1000,
            borderBottom: '1px solid rgba(0,0,0,0.05)'
        }}>
            <div style={{
                fontWeight: '800',      // బాగా బోల్డ్ గా
                fontSize: '1.5rem',     // కొంచెం పెద్దగా
                letterSpacing: '1px',   // అక్షరాల మధ్య గ్యాప్
                cursor: 'pointer',
                color: '#111'
            }}>

                BYW<span style={{ color: '#ff4d4d' }}>.</span>
            </div>
            <div style={{ display: 'flex', gap: '30px' }}>
                <a href="#about">About</a>
                <a href="#services">Services</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}