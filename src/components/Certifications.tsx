import { Award, Shield, Cloud, Network } from "lucide-react";

const Certifications = () => {
  const certifications = [
    { name: "Cisco Certified Network Associate (CCNA)", icon: Network, issuer: "Cisco" },
    { name: "Fortinet Network Security Expert (NSE)", icon: Shield, issuer: "Fortinet" },
    { name: "AWS Certified Solutions Architect", icon: Cloud, issuer: "Amazon Web Services" },
    { name: "CompTIA Security+", icon: Award, issuer: "CompTIA" },
    { name: "Certified Ethical Hacker (CEH)", icon: Shield, issuer: "EC-Council" },
    { name: "AWS Certified Security Specialty", icon: Cloud, issuer: "Amazon Web Services" },
  ];

  return (
    <section id="certifications" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Certifications</h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry-recognized certifications validating my expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="group p-6 bg-background rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <cert.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 leading-tight">{cert.name}</h3>
                  <p className="text-xs text-muted-foreground">{cert.issuer}</p>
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
