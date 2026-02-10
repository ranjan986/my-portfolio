import { Github, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-black/40 py-8 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Portfolio.
                </div>

                <p className="text-gray-500 text-sm">
                    © {new Date().getFullYear()} All rights reserved.
                </p>

                <div className="flex items-center gap-6">
                    <a href="https://github.com/ranjan986" className="text-gray-400 hover:text-primary transition-colors">
                        <Github size={20} />
                    </a>
                    <a href="https://www.linkedin.com/in/rajan-kushwaha-374b00253" className="text-gray-400 hover:text-primary transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                        <Twitter size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
