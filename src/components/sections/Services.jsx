const Services = () => {
  return (
    <section className="bg-surface-container-low py-section-gap">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-unit-xl">
          <h2 className="font-h2 text-h2 text-on-surface">
            How I Can Help You
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-unit-sm">
            Specialized services tailored for modern business needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-element-gap">
          <div className="bg-surface-container-lowest p-unit-lg rounded-xl shadow-sm hover:-translate-y-2 transition-all duration-300">
            <span className="material-symbols-outlined text-4xl text-primary mb-unit-md">
              web
            </span>
            <h4 className="font-h3 text-h3 mb-unit-sm">
              Landing Page Development
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant mb-unit-lg">
              High-converting, mobile-first landing pages built with React and
              Tailwind CSS.
            </p>
            <a
              href="#contact"
              className="text-primary font-label-md flex items-center gap-1 hover:gap-2 transition-all"
            >
              Contact Me
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="bg-surface-container-lowest p-unit-lg rounded-xl shadow-sm hover:-translate-y-2 transition-all duration-300">
            <span className="material-symbols-outlined text-4xl text-primary mb-unit-md">
              person_pin
            </span>
            <h4 className="font-h3 text-h3 mb-unit-sm">Portfolio Website</h4>
            <p className="font-body-md text-body-md text-on-surface-variant mb-unit-lg">
              Stand out from the crowd with a premium, personalized portfolio
              showcase.
            </p>
            <a
              href="#contact"
              className="text-primary font-label-md flex items-center gap-1 hover:gap-2 transition-all"
            >
              Contact Me
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="bg-surface-container-lowest p-unit-lg rounded-xl shadow-sm hover:-translate-y-2 transition-all duration-300">
            <span className="material-symbols-outlined text-4xl text-primary mb-unit-md">
              bug_report
            </span>
            <h4 className="font-h3 text-h3 mb-unit-sm">UI Bug Fixing</h4>
            <p className="font-body-md text-body-md text-on-surface-variant mb-unit-lg">
              Expert resolution of visual glitches, responsiveness issues, and
              performance bottlenecks.
            </p>
            <a
              href="#contact"
              className="text-primary font-label-md flex items-center gap-1 hover:gap-2 transition-all"
            >
              Contact Me
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
