import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
    {
        title: "Social Media Platform",
        description: "A full-featured online store with cart, payment gateway, and admin dashboard.",
        tech: ["React", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
        image: "bg-gradient-to-br from-blue-500 to-indigo-500", // Placeholder gradient
        github: "https://github.com/ranjan986/social-app.git",
        live: "https://social-app-phi-ruby.vercel.app",
    },
    {
        title: "Skill Swap Platform",
        description: "A platform where users can exchange skills with each other.",
        tech: ["React", "Node.js", "MongoDB", "Express.js", "Tailwind CSS", "JWT", "Bcrypt"],
        image: "bg-gradient-to-br from-emerald-500 to-teal-500", // Placeholder gradient
        github: "https://github.com/ranjan986/skill-swap.git",
        live: "https://skill-swap-app.onrender.com",
    },
    {
        title: "LocalHub",
        description: "A platform where users can find local services and businesses.",
        tech: ["React", "TypeScript", "OpenAI API"],
        image: "bg-gradient-to-br from-orange-500 to-red-500", // Placeholder gradient
        github: "https://github.com/ranjan986/localHub.git",
        live: "https://local-hub-woad.vercel.app/",
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-dark text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Featured <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-gray-400">Some of my recent work.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all hover:-translate-y-2"
                        >
                            <div className={`h-48 ${project.image} relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-white/10 rounded-full hover:bg-primary hover:text-white transition-colors backdrop-blur-sm"
                                    >
                                        <Github size={20} />
                                    </a>
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-white/10 rounded-full hover:bg-primary hover:text-white transition-colors backdrop-blur-sm"
                                    >
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs px-2 py-1 rounded bg-white/5 text-gray-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
