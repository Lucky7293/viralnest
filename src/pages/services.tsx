import { useState } from "react";
import { motion } from "framer-motion";
import { SiInstagram, SiYoutube, SiFacebook, SiTiktok, SiTelegram, SiSpotify } from "react-icons/si";
import { Linkedin, Twitter } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Services() {
  const platforms = [
    { id: "instagram", name: "Instagram", icon: SiInstagram, color: "text-pink-500" },
    { id: "youtube", name: "YouTube", icon: SiYoutube, color: "text-red-500" },
    { id: "tiktok", name: "TikTok", icon: SiTiktok, color: "text-cyan-400" },
    { id: "twitter", name: "Twitter/X", icon: Twitter, color: "text-white" },
    { id: "facebook", name: "Facebook", icon: SiFacebook, color: "text-blue-500" },
    { id: "telegram", name: "Telegram", icon: SiTelegram, color: "text-blue-400" },
    { id: "spotify", name: "Spotify", icon: SiSpotify, color: "text-green-500" },
    { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "text-blue-600" },
  ];

  const generateMockServices = (platform: string) => {
    const types = {
      instagram: ["Followers", "Likes", "Views", "Comments", "Story Views"],
      youtube: ["Views", "Subscribers", "Likes", "Watch Time"],
      tiktok: ["Followers", "Views", "Likes", "Shares"],
      twitter: ["Followers", "Retweets", "Likes", "Impressions"],
      facebook: ["Page Likes", "Post Likes", "Followers", "Shares"],
      telegram: ["Members", "Views", "Reactions"],
      spotify: ["Plays", "Followers", "Saves"],
      linkedin: ["Connections", "Post Likes", "Profile Views"]
    }[platform] || ["Followers", "Likes", "Views"];

    const quality = ["HQ", "Real", "Premium", "Targeted"];
    const speed = ["Instant", "Fast", "Drip-feed"];
    
    return Array.from({ length: 15 }).map((_, i) => {
      const type = types[i % types.length];
      const q = quality[i % quality.length];
      const s = speed[i % speed.length];
      return {
        id: `${platform}-${i + 1000}`,
        name: `${platform.charAt(0).toUpperCase() + platform.slice(1)} ${type} [${q}] [${s}] [365 Days Refill]`,
        rate: (Math.random() * 4 + 0.1).toFixed(3),
        min: 100,
        max: 100000,
        desc: `High quality ${type.toLowerCase()} for ${platform}. Non-drop guaranteed.`
      };
    });
  };

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Service <span className="text-gradient">Catalog</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Over 2,000 active services constantly monitored for speed and quality. Prices shown are per 1,000 units.
          </p>
        </div>

        <Tabs defaultValue="instagram" className="w-full">
          <TabsList className="flex flex-wrap h-auto bg-card border border-white/10 p-2 gap-2 justify-center mb-12">
            {platforms.map(platform => {
              const Icon = platform.icon;
              return (
                <TabsTrigger 
                  key={platform.id} 
                  value={platform.id}
                  className="data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2 py-2 px-4 rounded-md"
                >
                  <Icon className={platform.color} />
                  <span>{platform.name}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {platforms.map(platform => (
            <TabsContent key={platform.id} value={platform.id}>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-xl overflow-hidden"
              >
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/10 hover:bg-transparent">
                        <TableHead className="w-24 text-white">ID</TableHead>
                        <TableHead className="text-white min-w-[300px]">Service</TableHead>
                        <TableHead className="text-right text-white">Rate per 1K</TableHead>
                        <TableHead className="text-right text-white">Min / Max</TableHead>
                        <TableHead className="text-right text-white w-32">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {generateMockServices(platform.id).map(service => (
                        <TableRow key={service.id} className="border-white/5 hover:bg-white/5">
                          <TableCell className="font-mono text-muted-foreground">{service.id}</TableCell>
                          <TableCell>
                            <div className="font-medium text-white mb-1">{service.name}</div>
                            <div className="text-xs text-muted-foreground">{service.desc}</div>
                          </TableCell>
                          <TableCell className="text-right font-bold text-primary">${service.rate}</TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {service.min} / {service.max.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button size="sm" variant="outline" className="border-primary/50 hover:bg-primary/20 hover:text-white">
                              Buy Now
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}