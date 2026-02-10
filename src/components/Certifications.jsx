import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
    {
        title: "Full Stack Development Training",
        issuer: "Evelence Skills Pvt. Ltd.",
        date: "2026",
        link: "https://drive.google.com/file/d/1Fl6sfzPPKMKFzZXqdos6Tp2-VN6NQpO5/view?usp=drivesdk",
    },
    {
        title: "Comprehensive Software Development Using C++",
        issuer: "Udemy",
        date: "2026",
        link: "https://drive.google.com/file/d/1N7x5ldeKcfW-NCaGKu4XPCKz-lIEDS8w/view?usp=drivesdk",
    },
    {
        title: "Full Stack Development Internship",
        issuer: "Evelence Skills Pvt. Ltd.",
        date: "2026",
        link: "https://drive.google.com/file/d/1SacJZ2NzCmp1b1if7wYlIc5wmh6IF5ez/view?usp=drivesdk",
    },
];

const Certifications = () => {
    return (
        <section id="certifications" className="py-20 bg-dark/50">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Training & <span className="text-primary">Certifications</span>
                    </h2>
                    <p className="text-gray-400">Continuous learning and professional development.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => window.open(cert.link, "_blank")}
                            className="group bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all cursor-pointer relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                                <ExternalLink size={20} className="text-gray-400 group-hover:text-primary" />
                            </div>

                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <Award size={24} />
                            </div>

                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                {cert.title}
                            </h3>
                            <p className="text-gray-400 mb-1">{cert.issuer}</p>
                            <p className="text-sm text-gray-500">{cert.date}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
