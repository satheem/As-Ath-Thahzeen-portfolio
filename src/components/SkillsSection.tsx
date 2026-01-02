import { 
  Code2, 
  Database, 
  Cloud, 
  Award,
  CheckCircle2,
  Layers,
  Monitor
} from "lucide-react";

// Programming Languages from CV
const languages = [
  { name: "Python" },
  { name: "JavaScript" },
  { name: "R" },
  { name: "Java" },
];

// Databases from CV
const databases = [
  { name: "MySQL" },
  { name: "BigQuery" },
  { name: "MongoDB" },
];

// Frameworks & Libraries from CV
const frameworks = [
  { name: "Flask" },
  { name: "FastAPI" },
  { name: "Django" },
  { name: "React" },
  { name: "NumPy" },
  { name: "Pandas" },
];

// Operating Systems from CV
const operatingSystems = [
  { name: "Windows" },
  { name: "Linux" },
];

// Tools from CV
const tools = [
  { name: "Git/GitHub" },
  { name: "Google Cloud Platform" },
  { name: "Power BI" },
  { name: "Tableau" },
];

// Certifications from CV
const certifications = [
  {
    name: "PCEP - Certified Entry-Level Python Programmer",
    issuer: "Python Institute",
    year: "2025"
  },
  {
    name: "Google IT Automation With Python Professional Certificate",
    issuer: "Coursera",
    year: "2025"
  },
  {
    name: "Google Data Analytics Professional Certificate",
    issuer: "Coursera",
    year: "2025"
  },
  {
    name: "Oracle Cloud Infrastructure 2025 AI Foundations Associate (1Z0-1122-25)",
    issuer: "Oracle University",
    year: "2025"
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-12 sm:py-16 md:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 md:mb-16">
          <span className="text-gradient">Skills & Technologies</span>
        </h2>

        <div className="max-w-5xl mx-auto space-y-8 sm:space-y-10">
          {/* Programming Languages */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-5 h-5 text-primary" />
              <h3 className="text-lg sm:text-xl font-semibold text-foreground">Programming Languages</h3>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {languages.map((lang) => (
                <span
                  key={lang.name}
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-all"
                >
                  {lang.name}
                </span>
              ))}
            </div>
          </div>

          {/* Databases */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Database className="w-5 h-5 text-primary" />
              <h3 className="text-lg sm:text-xl font-semibold text-foreground">Databases</h3>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {databases.map((db) => (
                <span
                  key={db.name}
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-all"
                >
                  {db.name}
                </span>
              ))}
            </div>
          </div>

          {/* Frameworks & Libraries */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-primary" />
              <h3 className="text-lg sm:text-xl font-semibold text-foreground">Frameworks & Libraries</h3>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {frameworks.map((framework) => (
                <span
                  key={framework.name}
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-all"
                >
                  {framework.name}
                </span>
              ))}
            </div>
          </div>

          {/* Operating Systems */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Monitor className="w-5 h-5 text-primary" />
              <h3 className="text-lg sm:text-xl font-semibold text-foreground">Operating Systems</h3>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {operatingSystems.map((os) => (
                <span
                  key={os.name}
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-all"
                >
                  {os.name}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Cloud className="w-5 h-5 text-primary" />
              <h3 className="text-lg sm:text-xl font-semibold text-foreground">Tools & Platforms</h3>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {tools.map((tool) => (
                <span
                  key={tool.name}
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-all"
                >
                  {tool.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12 sm:mt-16">
          <div className="flex items-center justify-center gap-2 mb-6 sm:mb-8">
            <Award className="w-6 h-6 text-primary" />
            <h3 className="text-xl sm:text-2xl font-bold text-center">
              <span className="text-gradient">Certifications</span>
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-4 sm:p-5 rounded-xl border-gradient card-glow hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-foreground leading-tight mb-2">
                      {cert.name}
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">
                      {cert.issuer} • {cert.year}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;