'use client';

import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: "Project Alpha",
        description: "A comprehensive dashboard for data visualization using Next.js and D3.js.",
        tags: ["Next.js", "TypeScript", "D3.js", "Tailwind"],
        link: "#",
        github: "#"
    },
    {
        title: "Neon Commerce",
        description: "A modern e-commerce platform with a focus on speed and user experience.",
        tags: ["React", "Node.js", "Stripe", "PostgreSQL"],
        link: "#",
        github: "#"
    },
    {
        title: "Task Master",
        description: "Productivity application helping teams manage workflows efficiently.",
        tags: ["Vue.js", "Firebase", "Tailwind"],
        link: "#",
        github: "#"
    }
];

export default function Portfolio() {
    return (
        <section id="portfolio" className="py-20 bg-white text-zinc-900">
            <div className="max-w-6xl mx-auto px-4">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold mb-4">Selected Work</h2>
                    <p className="text-zinc-600 max-w-xl mx-auto">
                        A collection of projects that demonstrate my passion for building high-quality web applications.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group bg-zinc-50 rounded-lg border border-zinc-200 overflow-hidden hover:shadow-md transition-shadow"
                        >
                            <div className="aspect-video bg-zinc-200 w-full flex items-center justify-center text-zinc-400">
                                Project Image
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 text-zinc-900">{project.title}</h3>
                                <p className="text-zinc-600 text-sm mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs px-2 py-1 rounded-full bg-white text-zinc-600 border border-zinc-200">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4">
                                    <a href={project.github} className="flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
                                        <Github size={16} /> Code
                                    </a>
                                    <a href={project.link} className="flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
                                        <ExternalLink size={16} /> Demo
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
