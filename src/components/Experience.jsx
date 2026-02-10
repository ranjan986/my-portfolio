import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
    {
        role: "Full Stack Developer Intern",
        company: "Evilence Skills Pvt. Ltd.",
        duration: "Jan 2026 - March 2026",
        description: "I developed a Social Media Web Application inspire by Instagram using React.js, Node.js, Express.js, and MongoDB. It includes features like user authentication, post creation, likes, comments, following and also add additional feature like Question and Answer.",
    },
    {
        role: "Backend Developer Intern",
        company: "Codevirus Academy",
        duration: "Jun 2026 - March 2026",
        description: "I worked on building a backend for a web application using Node.js, Express.js, and MongoDB. It includes features like user authentication, Admin Authentication, and Online Exam Portal and Certificate Portal.",
    },
];

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-dark text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Work <span className="text-primary">Experience</span>
                    </h2>
                    <p className="text-gray-400">My professional journey and internships.</p>
                </motion.div>

                <div className="max-w-3xl mx-auto space-y-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-8 md:pl-0"
                        >
                            {/* Timeline Line */}
                            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

                            <div className={`md:flex items-center justify-between gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}>
                                {/* Timeline Dot */}
                                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full md:-translate-x-1/2 mt-1.5 md:mt-0 ring-4 ring-dark" />

                                <div className="md:w-1/2" />

                                <div className="md:w-1/2 glass-card p-6">
                                    <div className="flex items-center gap-2 text-primary mb-2">
                                        <Briefcase size={18} />
                                        <span className="font-medium">{exp.role}</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{exp.company}</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                                        <Calendar size={16} />
                                        <span>{exp.duration}</span>
                                    </div>
                                    <p className="text-gray-400 leading-relaxed text-sm">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
