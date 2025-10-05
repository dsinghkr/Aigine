import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";

const CTA = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl opacity-20 animate-glow-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl opacity-20 animate-glow-pulse" style={{ animationDelay: "1s" }} />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 hover:scale-105 transition-transform duration-500 cursor-default">
            Ready to Build Your AI Future?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto hover:text-foreground transition-colors duration-300 px-4">
            Let's discuss how <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold">AI</span><span className="text-muted-foreground font-semibold">ngine</span> can transform your business with intelligent AI solutions. 
            From concept to production, we make AI work for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-start">
          {/* Contact Form */}
          <div className="bg-card/50 backdrop-blur border border-border rounded-2xl p-6 sm:p-8 hover:shadow-glow-primary transition-all duration-500">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center">Get In Touch</h3>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-background/50 border-border hover:border-primary/50 focus:border-primary transition-colors duration-300"
                  required
                />
                <Input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-background/50 border-border hover:border-primary/50 focus:border-primary transition-colors duration-300"
                  required
                />
              </div>
              <Input
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
                className="bg-background/50 border-border hover:border-primary/50 focus:border-primary transition-colors duration-300"
              />
              <Textarea
                name="message"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={handleChange}
                className="bg-background/50 border-border hover:border-primary/50 focus:border-primary transition-colors duration-300 min-h-[120px]"
                required
              />
              <Button 
                type="submit"
                className="w-full bg-gradient-accent hover:shadow-glow-primary hover:scale-105 transition-all duration-300 text-base sm:text-lg"
              >
                <Send className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info & Quick Actions */}
          <div className="space-y-6 sm:space-y-8">
            <div className="bg-card/50 backdrop-blur border border-border rounded-2xl p-6 sm:p-8 hover:shadow-glow-primary transition-all duration-500">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Quick Contact</h3>
              <div className="space-y-3 sm:space-y-4">
                <Button 
                  size="lg" 
                  className="w-full bg-gradient-accent hover:shadow-glow-primary hover:scale-105 transition-all duration-300 text-base sm:text-lg justify-start"
                >
                  <Mail className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                  Email Us Directly
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full border-primary text-foreground hover:bg-primary/10 hover:scale-105 transition-all duration-300 text-base sm:text-lg justify-start"
                >
                  <Phone className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                  Schedule a Call
                </Button>
              </div>
            </div>

            <div className="bg-card/50 backdrop-blur border border-border rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">AI Innovation Partners</h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between p-2 sm:p-3 rounded-lg hover:bg-primary/5 transition-colors duration-300 cursor-pointer">
                  <span className="text-sm sm:text-base text-muted-foreground">TechCorp AI</span>
                  <span className="text-xs sm:text-sm text-primary">✓ AI Partner</span>
                </div>
                <div className="flex items-center justify-between p-2 sm:p-3 rounded-lg hover:bg-primary/5 transition-colors duration-300 cursor-pointer">
                  <span className="text-sm sm:text-base text-muted-foreground">IntelliSolutions</span>
                  <span className="text-xs sm:text-sm text-primary">✓ AI Partner</span>
                </div>
                <div className="flex items-center justify-between p-2 sm:p-3 rounded-lg hover:bg-primary/5 transition-colors duration-300 cursor-pointer">
                  <span className="text-sm sm:text-base text-muted-foreground">NeuralTech Labs</span>
                  <span className="text-xs sm:text-sm text-primary">✓ AI Partner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
