import { useState, useEffect } from "react";
import { ArrowRight, Github, Linkedin, Mail, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBackground from "@/assets/hero-bg.jpg";

const Hero = () => {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Zuber Mulla";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        
        {/* Particle effect background */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${6 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left side - Main content */}
          <div className="animate-fade-in space-y-8">
            <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full backdrop-blur-sm">
              <span className="text-primary font-mono text-sm flex items-center gap-2">
                <Terminal className="h-4 w-4" />
                <span className="animate-glow">Available for opportunities</span>
              </span>
            </div>

            <div>
              <h1 className="font-heading text-5xl md:text-7xl font-bold mb-4">
                <span className="text-foreground">Hi, I'm </span>
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  {displayedText}
                  <span className="inline-block w-1 h-12 md:h-16 bg-primary ml-1 animate-blink align-middle" />
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
                A passionate <span className="text-primary font-semibold">Cybersecurity</span>, <span className="text-primary font-semibold">Cloud</span>, and <span className="text-primary font-semibold">AI Enthusiast</span> focused on building secure and intelligent digital systems.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("projects")}
                size="lg"
                className="group font-semibold"
              >
                View My Work
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                size="lg"
                className="font-semibold border-primary/50 hover:bg-primary/10"
              >
                Connect
              </Button>
            </div>

            <div className="flex gap-6 pt-4">
              <a
                href="https://github.com/ZuberBSc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/zuber-mulla667"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="mailto:Zubermulla44.zm@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Right side - Terminal box */}
          <div className="animate-fade-in-left">
            <div className="bg-card/50 backdrop-blur-md border border-primary/30 rounded-lg shadow-2xl shadow-primary/20 overflow-hidden">
              <div className="bg-muted/50 px-4 py-3 border-b border-primary/20 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-muted-foreground font-mono ml-2">terminal</span>
              </div>
              
              <div className="p-6 font-mono text-sm space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-primary">$</span>
                  <span className="text-muted-foreground">whoami</span>
                </div>
                <div className="text-foreground pl-4">
                  Cybersecurity Specialist
                </div>
                
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-primary">$</span>
                  <span className="text-muted-foreground">cat expertise.txt</span>
                </div>
                <div className="text-foreground pl-4 space-y-1">
                  <div>→ Penetration Testing & Security Analysis</div>
                  <div>→ Digital Forensics & Incident Response</div>
                  <div>→ Network Security & Event Management</div>
                  <div>→ AI/ML Workflow</div>
                  <div>→ Cloud Infrastructure (AWS, Azure)</div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <span className="text-primary">$</span>
                  <span className="text-muted-foreground">echo $PHILOSOPHY</span>
                </div>
                <div className="text-primary pl-4 italic">
                  "Build Securely. Learn Continuously. Automate Intelligently."
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <span className="text-primary">$</span>
                  <span className="text-foreground animate-blink">_</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center p-2">
          <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
