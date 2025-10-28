import { ExternalLink, Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation();
  const projects = [
    {
      title: "AI-Powered Fraud Detection System",
      description: "Developed a machine learning model to detect fraudulent financial transactions using Python and scikit-learn. Designed and trained the model on imbalanced data, applying feature engineering and anomaly detection techniques to improve accuracy. Delivered insights through visual analytics and documentation simulating a real-world fintech use case.",
      tech: ["Python", "scikit-learn", "TensorFlow", "Pandas", "Data Analytics", "Machine Learning", "Visualization"],
      github: "#",
      demo: "#",
    },
    {
      title: "Network Security Simulation Lab",
      description: "Built a virtual lab environment to simulate cyberattacks and test network security defenses. Configured firewalls, IDS/IPS, and monitoring tools to detect suspicious activity and analyze traffic patterns. Gained hands-on experience in vulnerability assessment and threat mitigation practices.",
      tech: ["Wireshark", "VirtualBox", "Cisco Packet Tracer", "IDS/IPS", "Network Security", "Vulnerability Assessment", "SIEM", "Splunk"],
      github: "#",
      demo: "#",
    },
    {
      title: "Hand Hygiene Detection System",
      description: "The Hand Hygiene Detection System uses deep learning to monitor and evaluate correct handwashing practices based on the World Health Organization's 10-step guideline. A custom convolutional neural network (CNN) is trained on a large-scale image dataset containing thousands of samples representing each step, allowing the model to accurately classify and assess handwashing technique in real time. This project showcases how computer vision can be applied to public health and healthcare safety, combining AI innovation with social impact.",
      tech: ["Python", "TensorFlow", "CNNs", "OpenCV", "Image Processing", "Deep Learning"],
      github: "#",
      demo: "#",
    },
    {
      title: "Hotel Booking Cancellation Predictor",
      description: "The Hotel Booking Cancellation Predictor analyses over 119,000 booking records to forecast the likelihood of customer cancellations before check-in. Using a machine learning pipeline with advanced feature engineering, the model uncovers behavioural trends and booking patterns that contribute to cancellations. The insights generated can help hotels minimise losses, optimise resource allocation, and improve retention. This project highlights expertise in data science workflows, feature extraction, and delivering business intelligence from complex datasets.",
      tech: ["Python", "Pandas", "scikit-learn", "Feature Engineering", "Data Analytics", "Machine Learning"],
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
