import { Shield, Target, Zap, Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const About = () => {
  const { ref, isVisible } = useScrollAnimation();
  const philosophies = [
    { icon: Shield, text: "Build securely" },
    { icon: Target, text: "Learn continuously" },
    { icon: Zap, text: "Automate intelligently" },
  ];

  return (
    <section id="about" className="py-24 bg-card">
      <div ref={ref} className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">About Me</h2>
            <div className="w-20 h-1 bg-gradient-accent mx-auto mb-8" />
          </div>

          <div className="space-y-8 animate-slide-up">
            <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
              Computer Science graduate specializing in <span className="text-primary font-semibold">Cybersecurity</span> and <span className="text-primary font-semibold">Cloud</span>, passionate about <span className="text-primary font-semibold">AI-driven automation</span> and digital security. I combine technical expertise with creative problem-solving to build secure, scalable solutions at the intersection of security, cloud computing, and artificial intelligence.
            </p>

            <div className="grid md:grid-cols-3 gap-6 pt-8">
              {philosophies.map((item, index) => (
                <div
                  key={index}
                  className="group p-6 bg-background/50 backdrop-blur-sm rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 text-center"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:bg-primary/20 transition-colors">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <p className="font-mono font-semibold text-foreground">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 relative">
              <div className="absolute -left-4 -top-4 text-primary/20">
                <Quote className="h-12 w-12" />
              </div>
              <div className="p-8 bg-gradient-primary rounded-xl border border-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 backdrop-blur-sm" />
                <p className="text-2xl font-bold mb-3 relative z-10 font-mono italic">
                  "The best defense is understanding the offense."
                </p>
                <p className="text-sm text-muted-foreground relative z-10">
                  Security through knowledge and preparation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
