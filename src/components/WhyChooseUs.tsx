import { Check } from "lucide-react";

const benefits = [
  "AI-first approach - we think intelligently about every solution",
  "Zero ramp-up time - we integrate seamlessly with your team",
  "Transparent communication throughout the entire project lifecycle",
  "Deep expertise in cutting-edge AI technologies and ML frameworks",
  "Production-grade AI systems with enterprise-level reliability",
  "Flexible engagement models that scale with your AI needs",
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-16 sm:py-20 md:py-24 px-4 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 hover:scale-105 transition-transform duration-500 cursor-default">
              Why Choose <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">AI</span><span className="text-muted-foreground">ngine</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 hover:text-foreground transition-colors duration-300">
              We're AI specialists who understand the complexity of intelligent systems. 
              From neural networks to production deployments, we make AI work for your business.
            </p>
            <div className="space-y-3 sm:space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-2 sm:gap-3 animate-fade-in group hover:scale-105 transition-transform duration-300 cursor-pointer" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5 sm:mt-1 group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                    <Check className="h-3 w-3 sm:h-4 sm:w-4 text-primary group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <p className="text-sm sm:text-base text-foreground group-hover:text-primary transition-colors duration-300">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-8 md:mt-0">
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 sm:p-8 backdrop-blur border border-border hover:shadow-glow-primary hover:scale-105 transition-all duration-500 group">
              <div className="space-y-4 sm:space-y-6">
                {[
                  { label: "AI Models Deployed", value: "500+" },
                  { label: "Client Satisfaction", value: "98%" },
                  { label: "AI System Uptime", value: "99.9%" },
                  { label: "Repeat Partnerships", value: "85%" }
                ].map((stat, index) => (
                  <div key={index} className="flex items-center justify-between pb-3 sm:pb-4 border-b border-border last:border-b-0 last:pb-0 group-hover:border-primary/30 transition-colors duration-300">
                    <span className="text-sm sm:text-base text-muted-foreground group-hover:text-foreground transition-colors duration-300">{stat.label}</span>
                    <span className="text-xl sm:text-2xl font-bold text-primary group-hover:text-accent transition-colors duration-300">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
