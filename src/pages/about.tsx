import { motion } from "framer-motion";
import { Server, Activity, Shield, Users } from "lucide-react";

export default function About() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Story Section */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About <span className="text-gradient">ViralNest</span></h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Founded in 2018, ViralNest started with a simple mission: democratize social media growth. 
            We saw agencies charging massive markups for standard panel services, so we decided to build 
            the source. Today, we serve over 15,000 clients worldwide, processing millions of orders daily.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {[
            { value: "50M+", label: "Orders Processed" },
            { value: "15K+", label: "Active Resellers" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "< 15m", label: "Support Response" }
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl text-center border-t-4 border-t-primary">
              <div className="text-3xl md:text-4xl font-black text-white mb-2">{stat.value}</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold mb-10 text-center">Core <span className="text-gradient">Principles</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Speed First", icon: Activity, text: "Every millisecond counts. Our infrastructure is optimized for instant start times and rapid delivery." },
              { title: "Radical Transparency", icon: Shield, text: "We don't hide drops. If a service has issues, we mark it. If something fails, we refund it automatically." },
              { title: "Customer Obsessed", icon: Users, text: "Your success is our revenue. Our 24/7 support team is trained to solve problems, not read scripts." },
              { title: "Resilient Infrastructure", icon: Server, text: "Distributed systems ensuring that even if one node fails, your orders keep processing without interruption." }
            ].map((value, i) => {
              const Icon = value.icon;
              return (
                <div key={i} className="flex gap-6 p-8 rounded-2xl bg-card/30 border border-white/5">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="glass-card p-10 md:p-16 rounded-3xl text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-primary opacity-5 mix-blend-overlay" />
          <h2 className="text-3xl font-bold text-white mb-6 relative z-10">Powered by Next-Gen Technology</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8 relative z-10">
            Our proprietary drip-feed algorithms simulate organic human behavior perfectly. 
            Coupled with our retention-monitoring bots, we offer the most stable growth packages on the market. 
            Connect via our REST API and build your own empire on top of our foundation.
          </p>
        </div>

      </div>
    </div>
  );
}