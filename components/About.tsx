'use client';


export default function About() {
    return (
        <section id="about" className="py-20 bg-zinc-50 text-zinc-900">
            <div className="max-w-4xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1 space-y-4 text-zinc-700 leading-relaxed text-lg">
                        <p>
                            Hello! I'm a passionate developer based in Japan. I have a deep love for creating
                            software that solves real-world problems while looking beautiful.
                        </p>
                        <p>
                            With a background in both design and engineering, I bridge the gap between
                            how things look and how they work. I'm constantly learning new technologies
                            and refining my craft to deliver the best possible results.
                        </p>
                        <p>
                            When I'm not coding, you can find me exploring the mountains, reading tech blogs,
                            or experimenting with new coffee brewing methods.
                        </p>
                    </div>
                    <div className="w-48 h-48 shrink-0 bg-zinc-200 rounded-full flex items-center justify-center text-zinc-500 text-sm">
                        Profile Image
                    </div>
                </div>
            </div>
        </section>
    );
}
