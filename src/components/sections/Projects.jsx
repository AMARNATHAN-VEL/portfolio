import { useState } from "react";
import ecommerceImage from "../../assets/ecom.png";
import todoImage from "../../assets/todo.png";

const Projects = () => {
  const [projects] = useState([
    {
      id: 1,
      image: ecommerceImage,
      alt: "Ecommerce Web App UI",
      tags: [
        "React",
        "Vite",
        "React Router",
        "Context API",
        "Tailwind CSS",
        "JSON Server",
      ],
      title: "Ecommerce Web App",
      description:
        "Responsive ecommerce application with product listing, details, cart, authentication, and checkout workflows, powered by a JSON Server mock API and Context API state management with localStorage persistence.",
      liveLink: "https://stylecart-ecom.netlify.app/",
      githubLink: "https://github.com/AMARNATHAN-VEL/eCommerce",
    },
    {
      id: 2,
      image: todoImage,
      alt: "To-Do Application UI",
      tags: ["HTML5", "CSS3", "JavaScript", "localStorage"],
      title: "To-Do Application",
      description:
        "Task management application with create, update, delete, and persistent storage using localStorage, built with vanilla JavaScript and a responsive UI that works across devices.",
      liveLink: "https://amarnathan-vel.github.io/TO-DO-List/",
      githubLink: "https://github.com/AMARNATHAN-VEL/TO-DO-List",
    },
  ]);

  return (
    <section
      id="projects"
      className="py-section-gap max-w-[1200px] mx-auto px-6"
    >
      <div className="text-center mb-unit-xl">
        <h2 className="font-h2 text-h2 text-on-surface">Selected Work</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-unit-sm">
          A collection of projects that define my technical expertise
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-element-gap">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
          >
            <img
              src={project.image}
              alt={project.alt}
              className="w-full aspect-video object-cover"
            />
            <div className="p-unit-lg">
              <div className="flex flex-wrap gap-2 mb-unit-sm">
                {project.tags.map((tech) => (
                  <span
                    key={tech}
                    className="bg-primary/10 text-primary text-caption font-medium px-2 py-0.5 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <h4 className="font-h3 text-h3 mb-unit-xs">{project.title}</h4>
              <p className="font-body-md text-body-md text-on-surface-variant mb-unit-md line-clamp-2">
                {project.description}
              </p>
              <div className="flex gap-unit-sm">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-primary text-on-primary text-label-md px-4 py-2 rounded-lg transition-all active:scale-95 flex items-center gap-1"
                >
                  Live Demo
                  <span className="material-symbols-outlined text-sm">
                    open_in_new
                  </span>
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-outline-variant text-on-surface-variant text-label-md px-4 py-2 rounded-lg transition-all active:scale-95 flex items-center gap-1"
                >
                  GitHub
                  <span className="material-symbols-outlined text-sm">
                    code
                  </span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
