import { Code2 } from "lucide-react";

const projects = [
  {
    title: "Learning Management System (LMS)",
    description: "Designed and developed using Python and Django to deliver online courses and manage student data efficiently.",
    tech: ["Python", "Django", "MySQL"],
  },
  {
    title: "ERP & CRM Modules",
    description: "Developed and deployed using Python, Flask, and MySQL, streamlining financial and operational workflows.",
    tech: ["Python", "Flask", "MySQL"],
  },
  {
    title: "RESTful API Integration",
    description: "Built RESTful APIs with OAuth 2.0 authentication and payment gateway integrations.",
    tech: ["REST APIs", "OAuth 2.0", "Payment Gateway"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-12 sm:py-16 md:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 md:mb-16">
          <span className="text-gradient">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border-gradient card-glow hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex items-start gap-3 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base md:text-lg text-foreground">
                    {project.title}
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded-full bg-secondary text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;