import { motion } from "framer-motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import profileImg from "../assets/profile.png";

const About = () => {
    const [text] = useTypewriter({
        words: ['Full Stack Developer', 'Backend Developer', 'DevOps Engineer'],
        loop: 0,
        typeSpeed: 70,
        deleteSpeed: 50,
        delaySpeed: 1000,
    });

    return (
        <section id="about" className="py-20 bg-dark text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid md:grid-cols-2 gap-12 items-center"
                >
                    {/* Image Placeholder */}
                    <div className="relative group">
                        <div className="aspect-square rounded-2xl overflow-hidden bg-gray-800 border border-white/10 relative z-10 transition-transform duration-300 group-hover:scale-[1.02]">
                            <img
                                src={profileImg}
                                alt="Profile"
                                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary rounded-2xl -z-0 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
                    </div>

                    {/* Content */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            About <span className="text-primary">Me</span>
                        </h2>
                        <h3 className="text-xl md:text-3xl font-semibold mb-6">
                            Hi, I'm{' '}
                            <br />
                            <span className="text-red-500 font-bold">Ranjan Kushwaha</span>
                            <br />
                            <span className="text-white">a </span>
                            <span className="text-white font-bold">
                                {text}
                            </span>
                            <span className="text-red-500 font-bold">
                                <Cursor cursorStyle='|*' />
                            </span>
                        </h3>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            I am a passionate Full Stack Developer with a strong foundation in modern web technologies.
                            My journey involves building scalable applications, solving complex problems, and constantly learning new tools to improve my craft.
                        </p>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            I believe in clean code, user-centric design, and the power of collaboration.
                            Whether it's a small business website or a complex web application, I bring dedication and attention to detail to every project.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                                    6 Months
                                </h3>
                                <p className="text-sm text-gray-400 mt-1">Experience</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                                    10+
                                </h3>
                                <p className="text-sm text-gray-400 mt-1">Projects Completed</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
