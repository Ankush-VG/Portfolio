"use client";

import { motion } from "framer-motion";

export default function WorkExperience() {
    const experiences = [
        {
            role: "Software Developer",
            company: "Vishwaguru Infotech",
            duration: "June 2025 – Present",
            achievements: [
                "Developed and improved a large-scale HRMS system using Angular.",
                "Improved UI responsiveness and performance by 30% through modular component design.",
                "Built critical features for a healthcare platform using React and Supabase, increasing delivery efficiency by 25%.",
                "Created reusable components, API integrations, and advanced form validations.",
                "Reduced repetitive code and development time by 40%.",
                "Reduced frontend bugs by 35% through better Git workflows and debugging."
            ]
        },
        {
            role: "Software Development Intern",
            company: "Zidio Development",
            duration: "Aug 2024 – Oct 2024",
            achievements: [
                "Full stack development using Node.js and Express.js.",
                "Implemented backend APIs and application logic.",
                "Followed coding best practices and architecture guidelines.",
                "Contributed to improving performance and user experience."
            ]
        },
        {
            role: "Software Development Intern",
            company: "CodersCave",
            duration: "Aug 2024 – Sept 2024",
            achievements: [
                "Developed responsive web applications.",
                "Collaborated with cross-functional teams.",
                "Improved application load time by 20%.",
                "Resolved technical issues and optimized frontend performance."
            ]
        }
    ];

    return (
        <section className="py-40 px-6 md:px-24 bg-[#121212] text-white relative">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-sm tracking-[0.2em] font-medium uppercase text-zinc-500 mb-20"
                >
                    Work Experience
                </motion.h3>

                <div className="space-y-24">
                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className="relative pl-8 md:pl-0 group"
                        >
                            {/* Timeline Line */}
                            <div className="absolute left-[11px] md:left-auto md:-ml-[41px] top-2 bottom-[-96px] w-[1px] bg-zinc-800 group-last:hidden" />
                            {/* Timeline Dot */}
                            <div className="absolute left-[7px] md:left-auto md:-ml-[45px] top-2 w-2.5 h-2.5 rounded-full bg-zinc-700 ring-4 ring-[#121212] group-hover:bg-blue-400 group-hover:shadow-[0_0_10px_rgba(96,165,250,0.8)] transition-all duration-500" />

                            <div className="md:grid md:grid-cols-4 md:gap-12 items-baseline">
                                <div className="md:col-span-1 mb-4 md:mb-0 text-zinc-500 font-mono text-sm uppercase tracking-wider">
                                    {exp.duration}
                                </div>
                                <div className="md:col-span-3">
                                    <h4 className="text-3xl font-medium tracking-tight mb-2 text-zinc-100">{exp.role}</h4>
                                    <h5 className="text-xl text-blue-400 font-light mb-8">{exp.company}</h5>
                                    <ul className="space-y-4 text-zinc-400 font-light">
                                        {exp.achievements.map((item, i) => (
                                            <motion.li
                                                key={i}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: 0.2 + (i * 0.1) }}
                                                className="flex gap-4 group/item"
                                            >
                                                <span className="text-zinc-600 mt-1.5 transition-colors group-hover/item:text-blue-500">▹</span>
                                                <span className="leading-relaxed">{item}</span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
