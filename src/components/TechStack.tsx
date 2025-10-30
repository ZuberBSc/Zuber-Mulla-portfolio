import { Code2, Cloud, Shield, Brain, Database, Terminal, Lock, Network } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const TechStack = () => {
  const { ref, isVisible } = useScrollAnimation();
  const categories = [
    {
      title: "Programming",
      icon: Code2,
      techs: [
        { name: "Python", icon: "🐍" },
        { name: "Java", icon: "☕" },
        { name: "SQL", icon: "🗄️" },
        { name: "Bash/Powershell", icon: "💻" },
      ],
    },
    {
      title: "Cloud Platforms",
      icon: Cloud,
      techs: [
        { name: "AWS", icon: "☁️" },
        { name: "Azure", icon: "🌐" },
        { name: "Docker", icon: "🐳" },
        { name: "Kubernetes", icon: "⎈" },
      ],
    },
    {
      title: "Cybersecurity Tools",
      icon: Shield,
      techs: [
        { name: "Splunk", icon: "📊" },
        { name: "Wireshark", icon: "🦈" },
        { name: "Metasploit", icon: "🎯" },
        { name: "Nmap", icon: "🔍" },
      ],
    },
    {
      title: "AI & Machine Learning",
      icon: Brain,
      techs: [
        { name: "TensorFlow", icon: "🧠" },
        { name: "Scikit-learn", icon: "📈" },
        { name: "PyTorch", icon: "🔥" },
        { name: "OpenAI", icon: "🤖" },
      ],
    },
  ];

  const cyberTerms = [
    "Firewalls",
    "Intrusion Detection",
    "SIEM",
    "CIA Triad",
    "Vulnerability Assessment",
    "Threat Intelligence",
    "Zero Trust",
    "Defense in Depth",
    "Penetration Testing",
    "Incident Response",
    "Risk Management",
    "Encryption",
  ];

  return (
    <section id="tech-stack" className="py-24 bg-background relative overflow-hidden">
      {/* Background grid effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div ref={ref} className={`container mx-auto px-6 relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Tech Stack</h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tools and technologies I work with to build secure, scalable, and intelligent solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {categories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="group animate-slide-up"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <div className="bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 rounded-xl p-6 h-full transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg">{category.title}</h3>
                </div>

                <div className="space-y-3">
                  {category.techs.map((tech, techIndex) => (
                    <div
                      key={techIndex}
                      className="flex items-center gap-3 p-3 bg-background/50 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-200 hover:bg-background cursor-pointer group/item"
                    >
                      <span className="text-2xl group-hover/item:scale-125 transition-transform duration-200">
                        {tech.icon}
                      </span>
                      <span className={`font-medium font-mono text-foreground group-hover/item:text-primary transition-colors ${tech.name.length > 15 ? 'text-xs' : 'text-sm'}`}>
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 space-y-8">
          <div className="text-center">
            <h3 className="font-heading text-2xl font-semibold mb-6">Cybersecurity Expertise</h3>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {cyberTerms.map((term, index) => (
              <div
                key={index}
                className="px-4 py-2 bg-card/50 backdrop-blur-sm border border-primary/30 rounded-full hover:border-primary/60 hover:bg-primary/10 transition-all duration-300 cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <span className="text-sm font-mono text-foreground">{term}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-card/50 backdrop-blur-sm border border-primary/30 rounded-full">
              <Terminal className="h-5 w-5 text-primary animate-pulse" />
              <span className="text-sm font-mono text-muted-foreground">
                Constantly learning and exploring new technologies
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
