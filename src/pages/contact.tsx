import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Mail, MessageCircle, Info, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Message Sent!",
      description: "We've received your message and will reply shortly.",
    });
    form.reset();
  }

  const faqs = [
    {
      q: "What is an SMM panel?",
      a: "An SMM (Social Media Marketing) panel is a platform where you can purchase social media services like followers, likes, views, and comments at wholesale prices to boost online presence."
    },
    {
      q: "Is it safe to use ViralNest?",
      a: "Yes. We use organic delivery methods and drip-feed technology that complies with platform guidelines. We never ask for your passwords, only public profile links."
    },
    {
      q: "How does delivery work?",
      a: "Most services start instantly or within a few minutes of placing an order. The delivery speed depends on the specific package you choose—some are rapid, while others are drip-fed for organic appearance."
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept all major cryptocurrencies (BTC, ETH, USDT, etc.), credit/debit cards, PayPal, Perfect Money, and Payeer. Minimum deposit varies by method."
    },
    {
      q: "Do you offer refunds?",
      a: "Yes. If an order fails to deliver or drops beyond our refill guarantee period without a refill, we will refund the remaining balance to your ViralNest wallet."
    },
    {
      q: "How do I become a reseller?",
      a: "Anyone can be a reseller! Simply create an account, add funds, and either place orders manually for your clients or connect your own panel to our API for automated processing."
    }
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Get in <span className="text-gradient">Touch</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our support team is available 24/7. Whether you need API assistance, custom packages, or order support, we're here.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <Mail className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-1">Email Support</h3>
                <p className="text-muted-foreground text-sm mb-2">For general inquiries and partnerships.</p>
                <a href="mailto:support@viralnest.fake" className="text-primary hover:underline">support@viralnest.fake</a>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-start gap-4 border-l-4 border-l-[#0088cc]">
              <div className="w-12 h-12 rounded-full bg-[#0088cc]/20 flex items-center justify-center shrink-0">
                <MessageCircle className="text-[#0088cc]" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-1">Telegram</h3>
                <p className="text-muted-foreground text-sm mb-2">Fastest response for order issues.</p>
                <a href="#" className="text-[#0088cc] hover:underline">@ViralNestSupport</a>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-start gap-4 border-l-4 border-l-[#5865F2]">
              <div className="w-12 h-12 rounded-full bg-[#5865F2]/20 flex items-center justify-center shrink-0">
                <Info className="text-[#5865F2]" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-1">Discord Community</h3>
                <p className="text-muted-foreground text-sm mb-2">Join 5,000+ other resellers.</p>
                <a href="#" className="text-[#5865F2] hover:underline">Join Server</a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 glass-card p-8 md:p-10 rounded-3xl">
            <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="bg-background/50 border-white/10 text-white placeholder:text-muted-foreground focus-visible:ring-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" className="bg-background/50 border-white/10 text-white placeholder:text-muted-foreground focus-visible:ring-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Subject</FormLabel>
                      <FormControl>
                        <Input placeholder="Order #12345 Issue" className="bg-background/50 border-white/10 text-white placeholder:text-muted-foreground focus-visible:ring-primary" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="How can we help you?" 
                          className="min-h-[150px] bg-background/50 border-white/10 text-white placeholder:text-muted-foreground focus-visible:ring-primary" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full h-12 bg-gradient-primary text-white border-0 hover:opacity-90">
                  <Send className="w-4 h-4 mr-2" /> Send Message
                </Button>
              </form>
            </Form>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-white">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="glass-card border-white/10 px-6 rounded-xl data-[state=open]:border-primary/50 transition-colors">
                <AccordionTrigger className="text-left text-lg font-medium text-white hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </div>
  );
}