const Skills = () => {
  return (
    <section id="skills" className="py-section-gap max-w-[1200px] mx-auto px-6">
      <div className="text-center mb-unit-xl">
        <h2 className="font-h2 text-h2 text-on-surface">Technical Arsenal</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-unit-sm">
          The tools and technologies I use to build world-class products
        </p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-element-gap">
        <div className="bg-surface-container-lowest p-unit-lg rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-unit-md">
            <span className="material-symbols-outlined">code</span>
          </div>
          <h3 className="font-h3 text-h3 mb-unit-md">Languages</h3>
          <div className="flex flex-wrap gap-unit-xs">
            {["JavaScript (ES6+)", "HTML5", "CSS3"].map((item) => (
              <span
                key={item}
                className="px-3 py-1 bg-surface-variant text-on-surface-variant text-label-md rounded-full font-label-md border border-outline-variant"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-lowest p-unit-lg rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-unit-md">
            <span className="material-symbols-outlined">layers</span>
          </div>
          <h3 className="font-h3 text-h3 mb-unit-md">Frameworks & Libraries</h3>
          <div className="flex flex-wrap gap-unit-xs">
            {[
              "React.js",
              "Hooks",
              "React Router",
              "Context API",
              "Tailwind CSS",
            ].map((item) => (
              <span
                key={item}
                className="px-3 py-1 bg-surface-variant text-on-surface-variant text-label-md rounded-full font-label-md border border-outline-variant"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-lowest p-unit-lg rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-unit-md">
            <span className="material-symbols-outlined">construction</span>
          </div>
          <h3 className="font-h3 text-h3 mb-unit-md">APIs and Data</h3>
          <div className="flex flex-wrap gap-unit-xs">
            {[
              "REST APIs",
              "Fetch API",
              "Axios",
              "JSON handling",
              "JSON Server",
            ].map((item) => (
              <span
                key={item}
                className="px-3 py-1 bg-surface-variant text-on-surface-variant text-label-md rounded-full font-label-md border border-outline-variant"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-lowest p-unit-lg rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-unit-md">
            <span className="material-symbols-outlined">settings</span>
          </div>
          <h3 className="font-h3 text-h3 mb-unit-md">Tools and Platforms</h3>
          <div className="flex flex-wrap gap-unit-xs">
            {["GitHub", "GitHub Pages", "Netlify", "Vite", "localStorage"].map(
              (item) => (
                <span
                  key={item}
                  className="px-3 py-1 bg-surface-variant text-on-surface-variant text-label-md rounded-full font-label-md border border-outline-variant"
                >
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
