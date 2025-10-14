import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

const Blog = () => {
  const posts = [
    {
      title: "Advanced Network Penetration Testing - TryHackMe Lab",
      excerpt: "Deep dive into network exploitation techniques, including vulnerability scanning, privilege escalation, and post-exploitation strategies.",
      date: "March 2025",
      readTime: "8 min read",
      category: "TryHackMe",
    },
    {
      title: "Implementing Zero Trust Architecture in AWS",
      excerpt: "Step-by-step guide to building a zero trust network in cloud environments, focusing on identity verification and micro-segmentation.",
      date: "February 2025",
      readTime: "12 min read",
      category: "Cloud Security",
    },
    {
      title: "AI-Driven Malware Detection: A Practical Approach",
      excerpt: "Exploring machine learning algorithms for malware classification and real-time threat detection in enterprise environments.",
      date: "January 2025",
      readTime: "10 min read",
      category: "AI Security",
    },
    {
      title: "SIEM Configuration Best Practices with Splunk",
      excerpt: "Comprehensive guide to setting up and optimizing Splunk for security information and event management in production systems.",
      date: "December 2024",
      readTime: "15 min read",
      category: "SIEM",
    },
  ];

  return (
    <section id="blog" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Technical Write-ups</h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sharing insights, lab experiences, and technical deep-dives
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {posts.map((post, index) => (
            <Card
              key={index}
              className="group p-6 bg-card hover:bg-card/80 border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary border border-primary/20 rounded-full mb-3">
                  {post.category}
                </span>
                <h3 className="font-heading font-semibold text-xl mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-200">
            View All Posts
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
