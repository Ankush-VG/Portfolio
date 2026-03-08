"use client";

import { Mail, Github, Linkedin, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section className="py-40 px-6 md:px-24 bg-black text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.15)_0%,rgba(0,0,0,0)_70%)] rounded-t-full blur-3xl pointer-events-none" />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-sm tracking-[0.2em] font-medium uppercase text-zinc-500 mb-12"
                >
                    Get In Touch
                </motion.h3>

                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-6xl md:text-8xl font-medium mb-12 tracking-tighter"
                >
                    Let's build something <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-700">together.</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-zinc-400 mb-20 max-w-2xl mx-auto font-light leading-relaxed"
                >
                    Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-24"
                >
                    <a href="mailto:thisisankushpatil@gmail.com" className="group relative inline-flex items-center justify-center bg-white text-black px-10 py-5 rounded-full font-medium transition-transform duration-300 hover:scale-105">
                        <span className="absolute inset-0 rounded-full blur-md bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="relative flex items-center gap-3">
                            <Mail className="w-5 h-5 transition-transform group-hover:-rotate-6" /> Say Hello
                        </span>
                    </a>
                    <a href="#" className="group relative inline-flex items-center justify-center p-[1px] rounded-full overflow-hidden transition-transform duration-300 hover:scale-105">
                        <span className="absolute inset-0 bg-gradient-to-r from-zinc-700 to-zinc-900 group-hover:from-zinc-500 group-hover:to-zinc-700 transition-colors duration-300" />
                        <span className="relative flex items-center gap-3 bg-black/80 backdrop-blur-sm text-zinc-300 px-10 py-5 rounded-full transition-colors group-hover:text-white group-hover:bg-black/60">
                            <Download className="w-5 h-5 transition-transform group-hover:translate-y-1" /> Download Resume
                        </span>
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <div className="flex justify-center gap-10 border-t border-white/5 pt-16">
                        <a href="https://github.com/Include_GitHub_profile_link" target="_blank" rel="noreferrer" className="text-zinc-600 hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1">
                            <Github className="w-8 h-8" />
                        </a>
                        <a href="https://linkedin.com/in/thisisankush" target="_blank" rel="noreferrer" className="text-zinc-600 hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1">
                            <Linkedin className="w-8 h-8" />
                        </a>
                    </div>

                    <p className="text-zinc-700 mt-20 font-mono text-xs uppercase tracking-widest">
                        &copy; {new Date().getFullYear()} Ankush Patil. Crafted with Next.js & Framer Motion.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
