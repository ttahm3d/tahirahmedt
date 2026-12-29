import ViewResume from "./view-resume";

export default function Hero() {
  return (
    <section className="max-w-4xl mx-auto px-4 pt-14 pb-12 md:pt-20 md:pb-16 space-y-6">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-6/70 bg-accent-3/60 text-accent-11 text-xs font-mono">
        <span className="w-1.5 h-1.5 rounded-full bg-accent-9" />
        Senior SDE @ Autodesk
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-12">
        Hi, I&apos;m{" "}
        <span className="text-accent-11">Tahir Ahmed</span>.
      </h1>

      <p className="max-w-2xl text-lg md:text-xl text-gray-11 leading-relaxed">
        <span className="font-semibold text-gray-12">Fullstack Developer</span>{" "}
        with <span className="font-semibold text-gray-12">7+ years</span> of
        hands-on experience building scalable web applications using{" "}
        <span className="font-medium text-gray-12">React</span>,{" "}
        <span className="font-medium text-gray-12">Node.js</span>, and{" "}
        <span className="font-medium text-gray-12">Next.js</span>.
      </p>

      <ViewResume />
    </section>
  );
}
