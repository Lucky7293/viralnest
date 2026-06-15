import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Zap, ShieldCheck, DollarSign, Clock, ArrowRight, Activity, Globe, CheckCircle2 } from "lucide-react";

export default function Home() {
  const stats = [
    { label: "Orders Delivered", value: "50M+" },
    { label: "Starting From", value: "$0.001/K" },
    { label: "Live Support", value: "24/7" },
    { label: "Happy Clients", value: "15,000+" },
  ];

  const features = [
    { icon: <Zap className="text-cyan-400" size={24} />, title: "Ultra-Fast Delivery", desc: "Our system processes orders automatically within seconds of submission." },
    { icon: <Activity className="text-blue-500" size={24} />, title: "Drip-Feed Technology", desc: "Grow organically with custom delivery speeds tailored to your needs." },
    { icon: <DollarSign className="text-green-400" size={24} />, title: "Lowest Prices", desc: "Wholesale rates directly to you. Resell our services for massive profit." },
    { icon: <ShieldCheck className="text-purple-400" size={24} />, title: "365-Day Guarantee", desc: "Drop-proof services backed by our industry-leading retention warranty." },
    { icon: <Clock className="text-orange-400" size={24} />, title: "24/7 Live Support", desc: "Real human experts ready to assist you day or night, rain or shine." },
    { icon: <Globe className="text-indigo-400" size={24} />, title: "Reseller API", desc: "Integrate our power directly into your panel with our developer API." },
  ];

  const steps = [
    { title: "Create Account", desc: "Takes less than 30 seconds." },
    { title: "Add Funds", desc: "Crypto, Cards, and more." },
    { title: "Select Service", desc: "Choose from 1,000+ options." },
    { title: "Receive Results", desc: "Watch the magic happen." },
  ];

  const testimonials = [
    { name: "Alex Mercer", role: "Agency Owner", text: "ViralNest completely changed how we handle client growth. The API is flawless and the prices leave plenty of margin." },
    { name: "Sarah Jenkins", role: "Content Creator", text: "I've tried 10 different panels. This is the only one where 'Instant' actually means instant. Outstanding quality." },
    { name: "Marcus Torres", role: "Reseller", text: "Their 365-day refill guarantee is real. My customers are happier than ever, and my support tickets have dropped 90%." },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-8 text-cyan-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              System Operational — 99.99% Uptime
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Command Center for <br />
              <span className="text-gradient">Digital Dominance</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10">
              The high-octane SMM panel for professional resellers, agencies, and creators. Real growth, wholesale prices, instant delivery.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 bg-gradient-primary text-white border-0 shadow-[0_0_30px_-5px_rgba(37,99,235,0.5)] hover:shadow-[0_0_40px_-5px_rgba(37,99,235,0.7)] transition-all">
                Get Started Now <ArrowRight className="ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 border-white/20 hover:bg-white/5" asChild>
                <Link href="/services">View Services</Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto p-6 rounded-2xl glass-card">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col items-center justify-center p-4">
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-card/50 relative border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose <span className="text-gradient">ViralNest</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">We've engineered the perfect platform for resellers who demand reliability and speed.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-background border border-white/5 hover:border-white/10 hover:bg-white/[0.02] transition-colors group"
              >
                <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Launch in <span className="text-gradient">Minutes</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 -translate-y-1/2 z-0" />
            
            {steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center text-2xl font-bold text-white shadow-[0_0_20px_-5px_var(--color-primary)] mb-6">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-24 bg-card/50 border-y border-white/5">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">The ViralNest <span className="text-gradient">Advantage</span></h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-4 border-b border-white/10 text-muted-foreground font-medium">Feature</th>
                  <th className="p-4 border-b border-primary/50 text-white font-bold text-lg bg-primary/10 rounded-t-lg">ViralNest</th>
                  <th className="p-4 border-b border-white/10 text-muted-foreground font-medium">Standard Panels</th>
                </tr>
              </thead>
              <tbody className="text-lg">
                {[
                  { label: "Pricing", pro: "Wholesale/Direct", con: "Retail Markup" },
                  { label: "Delivery Speed", pro: "Instant/Automated", con: "Manual/Delayed" },
                  { label: "Quality", pro: "Real/Active Accounts", con: "Low Quality Bots" },
                  { label: "Refill Guarantee", pro: "Up to 365 Days", con: "None or 30 Days" },
                  { label: "Support Response", pro: "< 15 Minutes", con: "24-48 Hours" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5">
                    <td className="p-4 text-muted-foreground">{row.label}</td>
                    <td className="p-4 text-white font-medium bg-primary/5 border-x border-primary/20">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="text-primary" size={20} />
                        {row.pro}
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground opacity-70">{row.con}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Trusted by <span className="text-gradient">Professionals</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, i) => (
              <div key={i} className="glass-card p-8 rounded-2xl relative">
                <div className="text-4xl text-primary/40 absolute top-4 left-4 font-serif">"</div>
                <p className="text-lg text-white mb-8 relative z-10 pt-4">{test.text}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold text-white text-lg">
                    {test.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-white">{test.name}</div>
                    <div className="text-sm text-muted-foreground">{test.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}