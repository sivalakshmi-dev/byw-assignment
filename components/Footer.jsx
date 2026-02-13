// export default function Footer() {
//     return (
//         <section id="contact" style={{ borderTop: "1px solid #eee" }}>
//             <h2>Contact Us</h2>
//             <p>Email: contact@byw.com</p>
//             <p style={{ marginTop: "30px", color: "#999" }}>
//                 © 2026 BYW Assignment Landing Page
//             </p>
//         </section>
//     );
// }





























export default function Footer() {
    return (
        <footer id="contact" style={{
            padding: '100px 10% 40px 10%',
            background: '#fff',
            borderTop: '1px solid #eee'
        }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '40px',
                marginBottom: '100px'
            }}>
                <h2 style={{ fontSize: '3.5rem', margin: 0 }}>Contact Us</h2>
                <div>
                    <p style={{ margin: 0 }}>General Inquiries</p>
                    <a href="mailto:contact@byw.com" style={{
                        fontSize: '1.5rem',
                        color: '#000',
                        textDecoration: 'none',
                        borderBottom: '2px solid #000'
                    }}>
                        contact@byw.com
                    </a>
                </div>
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '40px',
                borderTop: '1px solid #eee'
            }}>
                <p style={{ fontSize: '0.8rem', color: '#999' }}>
                    © 2026 BYW Assignment Landing Page
                </p>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <a href="#" style={{ color: '#000', textDecoration: 'none', fontSize: '0.9rem' }}>Instagram</a>
                    <a href="#" style={{ color: '#000', textDecoration: 'none', fontSize: '0.9rem' }}>LinkedIn</a>
                    <a href="#" style={{ color: '#000', textDecoration: 'none', fontSize: '0.9rem' }}>FaceBook</a>

                </div>
            </div>
        </footer>
    );
}