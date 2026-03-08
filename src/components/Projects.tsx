"use client";

import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {
    const projects = [
        {
            title: "ZappCarts",
            type: "AI-Powered Ecommerce Platform",
            description: "An AI-powered ecommerce platform designed to improve online shopping with intelligent automation and conversational commerce.",
            stack: ["React", "Supabase", "WhatsApp Cloud API", "LLM APIs"],
            features: [
                "AI-powered product recommendation system",
                "WhatsApp AI chatbot for product queries & order tracking",
                "Authentication and user management",
                "Smart pricing logic and real-time inventory"
            ],
            impact: "Improved responsiveness by 30%, reduced support workload by 40%, and increased user engagement by 25%.",
            link: "#",
            github: "#"
        },
        {
            title: "BidNow",
            type: "Real-time Auction Platform",
            description: "A real-time online auction platform where users can participate in live bidding events.",
            stack: ["Angular", "Node.js", "Express.js", "MongoDB", "JWT"],
            features: [
                "Secure authentication system",
                "Real-time bidding system via WebSockets",
                "Auction management dashboard",
                "Scalable backend architecture"
            ],
            impact: "Delivered a responsive cross-device UI with a robust and secure authentication flow.",
            link: "#",
            github: "#"
        }
    ];

    return (
        <section className="py-40 px-6 md:px-24 bg-[#121212] text-white relative overflow-hidden">
            {/* Ambient Background Glow for Awwwards-tier depth */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(59,130,246,0.05)_0%,rgba(0,0,0,0)_70%)] rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-sm tracking-[0.2em] font-medium uppercase text-zinc-500 mb-20"
                >
                    Featured Projects
                </motion.h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: idx * 0.2 }}
                            className="group relative flex flex-col justify-between rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-transparent hover:from-blue-500/20 transition-all duration-500"
                        >
                            {/* Inner ambient glow that intensifies on hover */}
                            <div className="absolute inset-0 bg-white/5 blur-xl group-hover:bg-blue-500/10 transition-colors duration-500 rounded-3xl" />

                            <div className="relative z-10 h-full flex flex-col p-10 bg-[#121212]/80 backdrop-blur-xl border border-white/5 rounded-[23px] transition-transform duration-500 group-hover:-translate-y-1">
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h5 className="text-blue-400 font-mono text-xs uppercase tracking-widest mb-3">{project.type}</h5>
                                        <h4 className="text-4xl font-semibold tracking-tight text-white">{project.title}</h4>
                                    </div>
                                    <div className="flex gap-4 text-zinc-500">
                                        <a href={project.github} className="hover:text-white transition-colors hover:scale-110 duration-300"><Github className="w-6 h-6" /></a>
                                        <a href={project.link} className="hover:text-white transition-colors hover:scale-110 duration-300"><ExternalLink className="w-6 h-6" /></a>
                                    </div>
                                </div>

                                <p className="text-zinc-400 text-lg mb-10 leading-relaxed font-light">
                                    {project.description}
                                </p>

                                <div className="mb-10">
                                    <h6 className="text-xs font-medium text-zinc-300 mb-4 uppercase tracking-[0.1em]">Key Features</h6>
                                    <ul className="space-y-3 text-zinc-400 font-light">
                                        {project.features.map((feature, i) => (
                                            <li key={i} className="flex gap-3 items-start">
                                                <span className="text-blue-500 mt-1">▹</span> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mb-10 bg-white/[0.02] p-6 rounded-2xl border border-white/5">
                                    <h6 className="text-xs font-medium text-zinc-300 mb-2 uppercase tracking-[0.1em]">Impact</h6>
                                    <p className="text-zinc-400 text-sm font-light leading-relaxed">{project.impact}</p>
                                </div>

                                <div className="pt-8 border-t border-white/5 flex flex-wrap gap-3 mt-auto">
                                    {project.stack.map((tech, i) => (
                                        <span key={i} className="text-xs font-mono text-zinc-400 bg-white/5 px-4 py-1.5 rounded-full border border-white/5 transition-colors group-hover:border-white/10 group-hover:bg-white/10">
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
}
