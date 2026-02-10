import { motion } from "framer-motion";
import {
    FaReact, FaNodeJs, FaDocker, FaAws, FaGitAlt
} from "react-icons/fa";
import {
    SiTypescript, SiTailwindcss, SiNextdotjs, SiRedux, SiFramer,
    SiExpress, SiMongodb, SiPostgresql, SiFirebase, SiPostman, SiVite
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscCode } from "react-icons/vsc";

const skillsData = [
    {
        category: "Frontend",
        skills: [
            { name: "React", icon: FaReact, color: "#61DAFB" },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
            { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
            { name: "Redux", icon: SiRedux, color: "#764ABC" },
            { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
        ],
    },
    {
        category: "Backend",
        skills: [
            { name: "Node.js", icon: FaNodeJs, color: "#339933" },
            { name: "Express", icon: SiExpress, color: "#ffffff" },
            { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
            { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
            { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
            { name: "REST APIs", icon: TbApi, color: "#ffffff" },
        ],
    },
    {
        category: "Tools & DevOps",
        skills: [
            { name: "Git", icon: FaGitAlt, color: "#F05032" },
            { name: "Docker", icon: FaDocker, color: "#2496ED" },
            { name: "AWS", icon: FaAws, color: "#FF9900" },
            { name: "VS Code", icon: VscCode, color: "#007ACC" },
            { name: "Postman", icon: SiPostman, color: "#FF6C37" },
            { name: "Vite", icon: SiVite, color: "#646CFF" },
        ],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-dark/50 relative">
            {/* Background glow for visual interest */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        My <span className="text-primary">Skills</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A comprehensive overview of the technologies and tools I work with to bring ideas to life.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {skillsData.map((category, index) => (
                        <motion.div
                            key={category.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-6"
                        >
                            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                <span className="w-2 h-8 bg-gradient-to-b from-primary to-secondary rounded-full" />
                                {category.category}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill) => (
                                    <div
                                        key={skill.name}
                                        className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg border border-white/5 transition-colors group cursor-default"
                                    >
                                        <skill.icon className="text-lg group-hover:scale-110 transition-transform" style={{ color: skill.color }} />
                                        <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
