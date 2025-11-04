import { Award, Shield, Cloud, Network } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Certifications = () => {
  const { ref, isVisible } = useScrollAnimation();
  const certifications = [
    { name: "Introduction to Cybersecurity", short: "Intro to Cybersecurity", icon: Shield, issuer: "Cisco Networking Academy", year: "2025", inProgress: false },
    { name: "Cyber Threat Management", short: "Threat Management", icon: Shield, issuer: "Cisco Networking Academy", year: "2025", inProgress: false },
    { name: "Data Analytics Essentials", short: "Data Analytics", icon: Network, issuer: "Cisco Networking Academy", year: "2025", inProgress: false },
    { name: "CompTIA Security+", short: "Security+", icon: Award, issuer: "CompTIA", year: "In Progress", inProgress: true },
  ];

  return (
    <section id="certifications" className="py-24 bg-card">
      <div ref={ref} className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Certifications</h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry-recognized certifications validating my expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="group relative p-6 bg-background/50 backdrop-blur-sm rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-2 animate-slide-up overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:via-primary/5 group-hover:to-transparent transition-all duration-300" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <cert.icon className="h-7 w-7 text-primary" />
                  </div>
                  <span className={`text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded transition-opacity duration-300 ${cert.inProgress ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                    {cert.inProgress ? 'In Progress' : cert.year}
                  </span>
                </div>
                
                <div>
                  <h3 className="font-semibold text-base mb-2 leading-tight group-hover:text-primary transition-colors">
                    {cert.short}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-1 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    {cert.name}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono">{cert.issuer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 border border-primary/30 rounded-full">
            <Award className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary">Committed to continuous professional development</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
