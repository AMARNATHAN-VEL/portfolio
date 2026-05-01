const Hero = () => {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-section-gap flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-container/20 text-primary rounded-full mb-unit-lg">
        <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        <span className="font-label-md text-label-md">
          Available for Freelance Work
        </span>
      </div>

      <h1 className="font-display text-display mb-unit-md text-on-surface">
        Hi, I&apos;m Amarnathan 👋
      </h1>

      <p className="font-h3 text-h3 text-secondary mb-unit-lg">
        Frontend Developer | React.js Specialist
      </p>

      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-unit-xl">
        I build modern, high-performance, and responsive web applications with a
        focus on user-centric design and pixel-perfect execution.
      </p>

      <div className="flex flex-wrap justify-center gap-unit-md">
        <a
          href="#projects"
          className="bg-primary text-on-primary px-unit-xl py-4 rounded-lg font-h3 text-body-md transition-all active:scale-95 shadow-md hover:shadow-lg"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="border border-primary text-primary px-unit-xl py-4 rounded-lg font-h3 text-body-md transition-all active:scale-95 hover:bg-primary/5"
        >
          Hire Me
        </a>
      </div>
    </section>
  );
};

export default Hero;
