import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
    const form = useRef();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: "", message: "" });

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: "", message: "" });

        // Replace these with your actual EmailJS credentials
        // Sign up at https://www.emailjs.com/
        const SERVICE_ID = "service_u69xysp";
        const TEMPLATE_ID = "template_tz6pzm6";
        const PUBLIC_KEY = "wQlW2L4plntwoG2PS";

        emailjs
            .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, {
                publicKey: PUBLIC_KEY,
            })
            .then(
                () => {
                    setLoading(false);
                    setStatus({ type: "success", message: "Message sent successfully!" });
                    form.current.reset();
                    setTimeout(() => setStatus({ type: "", message: "" }), 5000);
                },
                (error) => {
                    setLoading(false);
                    console.error("FAILED...", error);
                    setStatus({ type: "error", message: `Failed to send message. Please try again. Error: ${error.text || JSON.stringify(error)}` });
                }
            );
    };

    return (
        <section id="contact" className="py-20 bg-dark/50 overflow-hidden relative">
            <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Get In <span className="text-primary">Touch</span>
                    </h2>
                    <p className="text-gray-400">Feel free to reach out for collaborations or just a friendly hello</p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 text-white">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-primary">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Email</p>
                                    <p className="font-medium">ranjan87518@gmail.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-primary">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Phone</p>
                                    <p className="font-medium">+91 9153096073</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-primary">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Location</p>
                                    <p className="font-medium">Lucknow, Uttar Pradesh, India</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.form
                        ref={form}
                        onSubmit={sendEmail}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="text"
                                name="user_name"
                                placeholder="Your Name"
                                required
                                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:bg-white/10 transition-all w-full backdrop-blur-sm"
                            />
                            <input
                                type="email"
                                name="user_email"
                                placeholder="Your Email"
                                required
                                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:bg-white/10 transition-all w-full backdrop-blur-sm"
                            />
                        </div>
                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            required
                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:bg-white/10 transition-all w-full backdrop-blur-sm"
                        />
                        <textarea
                            name="message"
                            rows="4"
                            placeholder="Your Message"
                            required
                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary focus:bg-white/10 transition-all w-full resize-none backdrop-blur-sm"
                        />

                        {status.message && (
                            <div className={`p-3 rounded-lg text-sm ${status.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                {status.message}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? <Loader2 size={18} className="animate-spin" /> : <>Send Message <Send size={18} /></>}
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
