import { ExternalLink, Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation();
  const projects = [
    {
      title: "AI-Powered Threat Detection System",
      description: "Machine learning model that analyzes network traffic patterns to identify and prevent security threats in real-time. Implemented using Python, TensorFlow, and integrated with cloud infrastructure for scalable monitoring.",
      tech: ["Python", "TensorFlow", "AWS", "Docker"],
      github: "#",
      demo: "#",
    },
    {
      title: "Cloud Security Automation Platform",
      description: "Automated security compliance checker for AWS infrastructure. Scans cloud resources, identifies misconfigurations, and generates detailed security reports with remediation recommendations.",
      tech: ["Python", "AWS Lambda", "Terraform", "Splunk"],
      github: "#",
      demo: "#",
    },
    {
      title: "Zero Trust Network Architecture",
      description: "Designed and implemented a zero-trust security model for enterprise applications. Includes identity verification, micro-segmentation, and continuous monitoring using modern DevSecOps practices.",
      tech: ["Kubernetes", "Istio", "OAuth2", "Prometheus"],
      github: "#",
      demo: "#",
    },
    {
      title: "Incident Response Automation Tool",
      description: "Streamlined security incident response workflow with automated playbooks. Integrates with SIEM systems to detect, analyze, and respond to security events with minimal human intervention.",
      tech: ["Python", "Splunk", "Ansible", "REST API"],
      github: "#",
      demo: "#",
    },
    {
      title: "Blockchain-Based Identity Management",
      description: "Decentralized identity verification system using blockchain technology. Ensures privacy-preserving authentication and provides users with complete control over their digital identities.",
      tech: ["Solidity", "Ethereum", "React", "IPFS"],
      github: "#",
      demo: "#",
    },
    {
      title: "Vulnerability Assessment Dashboard",
      description: "Comprehensive vulnerability scanning and management platform. Aggregates data from multiple security tools, prioritizes risks, and provides actionable insights through an intuitive dashboard.",
      tech: ["React", "Node.js", "PostgreSQL", "Nmap"],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-background">
      <div ref={ref} className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing my work in cybersecurity, cloud computing, and AI-driven solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group p-6 bg-card hover:bg-card/80 border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <h3 className="font-heading font-semibold text-xl mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary border border-primary/20 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="h-4 w-4" />
                  Code
                </a>
                <a
                  href={project.demo}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  View
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
