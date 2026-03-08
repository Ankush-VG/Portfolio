"use client";

import { motion } from "framer-motion";

export default function AboutMe() {
    return (
        <section className="py-40 px-6 md:px-24 bg-[#121212] text-white relative z-10 overflow-hidden">
            <div className="max-w-4xl mx-auto relative">
                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-sm tracking-[0.2em] font-medium uppercase text-zinc-500 mb-12"
                >
                    About Me
                </motion.h3>

                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] mb-20 text-balance text-zinc-100"
                >
                    I am a software developer specializing in modern web applications and full-stack development.
                    I focus on scalable frontend architectures, clean components, and AI integrations.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-lg text-zinc-400 font-light leading-relaxed">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <p className="mb-8">
                            With experience building production systems using React, Angular, Node.js, and Supabase,
                            I have delivered high-performance features for HRMS platforms, healthcare systems,
                            and AI-enabled ecommerce ecosystems.
                        </p>
                        <p>
                            My approach revolves around API-driven development, performance optimization, and
                            real-time systems, consistently reducing development time and frontend bugs through
                            better workflows and reusable architecture.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col justify-center"
                    >
                        <div className="relative group rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-transparent">
                            <div className="absolute inset-0 bg-white/5 blur-xl group-hover:bg-white/10 transition-colors duration-500 rounded-3xl" />
                            <div className="relative border border-white/5 rounded-[23px] p-10 bg-[#121212]/80 backdrop-blur-md">
                                <h4 className="text-zinc-100 font-medium mb-8 text-xl tracking-tight">Core Focus</h4>
                                <ul className="space-y-5">
                                    {[
                                        { label: "Scalable Frontend Architectures", color: "bg-blue-400" },
                                        { label: "API-Driven Development", color: "bg-purple-400" },
                                        { label: "AI-Powered Integrations", color: "bg-emerald-400" },
                                        { label: "Performance Optimization", color: "bg-amber-400" }
                                    ].map((item, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 0.5 + (i * 0.1) }}
                                            className="flex items-center gap-4 text-zinc-300"
                                        >
                                            <div className={`w-1.5 h-1.5 rounded-full ${item.color} shadow-[0_0_10px_currentColor]`} />
                                            {item.label}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
