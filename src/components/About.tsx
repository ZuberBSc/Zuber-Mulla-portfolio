import { GraduationCap, Lightbulb, Rocket } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Academic Background",
      description: "Computer Science degree with specialization in Cyber Security",
    },
    {
      icon: Lightbulb,
      title: "Continuous Learning",
      description: "Passionate about technology, innovation, and staying ahead of emerging threats",
    },
    {
      icon: Rocket,
      title: "Technical Focus",
      description: "AI-driven security solutions, cloud infrastructure, and intelligent automation",
    },
  ];

  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">About Me</h2>
            <div className="w-20 h-1 bg-gradient-accent mx-auto mb-8" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              As a Computer Science graduate specializing in Cybersecurity, I combine technical expertise with creative problem-solving to build secure, scalable solutions. My passion lies at the intersection of security, cloud computing, and artificial intelligence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="p-6 bg-background rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-primary rounded-xl text-center">
            <p className="text-lg font-medium mb-4">
              "Technology is best when it brings people together while keeping them safe."
            </p>
            <p className="text-sm text-muted-foreground">
              Committed to creating innovative solutions that protect digital assets and empower users
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
