"use client";

import { Code2, Database, Layers, Wrench } from "lucide-react";
import { motion } from "framer-motion";

export default function Skills() {
    const skillCategories = [
        {
            title: "Languages",
            icon: <Code2 className="w-6 h-6 mb-6 text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]" />,
            skills: ["Java", "JavaScript", "TypeScript", "HTML", "CSS", "JSX"],
        },
        {
            title: "Frameworks & Libraries",
            icon: <Layers className="w-6 h-6 mb-6 text-purple-400 drop-shadow-[0_0_8px_rgba(192,132,252,0.5)]" />,
            skills: ["ReactJS", "Next.js", "Angular", "Node.js", "Express.js", "Framer Motion"],
        },
        {
            title: "Databases",
            icon: <Database className="w-6 h-6 mb-6 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />,
            skills: ["MySQL", "MongoDB", "Supabase"],
        },
        {
            title: "Tools & Platforms",
            icon: <Wrench className="w-6 h-6 mb-6 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" />,
            skills: ["Git", "GitHub", "Postman", "MongoDB Atlas", "MySQL Workbench", "LLM APIs"],
        },
    ];

    return (
        <section className="py-40 px-6 md:px-24 bg-[#121212] text-white relative">
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-sm tracking-[0.2em] font-medium uppercase text-zinc-500 mb-20 text-center"
                >
                    Technical Arsenal
                </motion.h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: idx * 0.15 }}
                            className="group relative rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-transparent hover:from-white/20 transition-all duration-500"
                        >
                            <div className="absolute inset-0 bg-white/5 blur-xl group-hover:bg-white/10 transition-colors duration-500 rounded-3xl" />
                            <div className="relative h-full border border-white/5 rounded-[23px] p-8 bg-[#121212]/80 backdrop-blur-md text-center md:text-left transition-transform duration-500 group-hover:-translate-y-1">
                                <div className="flex justify-center md:justify-start transform transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">
                                    {category.icon}
                                </div>
                                <h4 className="text-xl font-medium tracking-tight mb-8 text-zinc-100">{category.title}</h4>
                                <ul className="space-y-4">
                                    {category.skills.map((skill, sIdx) => (
                                        <li key={sIdx} className="text-zinc-400 flex items-center justify-center md:justify-start gap-3">
                                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-zinc-400 transition-colors duration-300" />
                                            <span className="font-light">{skill}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
