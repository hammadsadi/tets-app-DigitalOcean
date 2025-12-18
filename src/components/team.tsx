"use client";

import { ScrollReveal } from "./scroll-reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Twitter, Github } from "lucide-react";

const team = [
  {
    name: "Alex Morgan",
    role: "Creative Director",
    bio: "Visionary leader with 15+ years in design and branding",
    initials: "AM",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Samantha Lee",
    role: "Lead Developer",
    bio: "Full-stack expert passionate about clean code",
    initials: "SL",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "Marcus Johnson",
    role: "Marketing Strategist",
    bio: "Data-driven marketer focused on ROI and growth",
    initials: "MJ",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    name: "Rachel Kim",
    role: "UX/UI Designer",
    bio: "Crafting intuitive experiences that users love",
    initials: "RK",
    gradient: "from-orange-500 to-red-500",
  },
];

export function Team() {
  return (
    <section id="team" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Talented professionals dedicated to bringing your vision to life
              with creativity and expertise.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {team.map((member, index) => (
            <ScrollReveal key={member.name} delay={index * 0.1}>
              <Card className="group border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl overflow-hidden">
                {/* Avatar */}
                <div className="relative overflow-hidden">
                  <div
                    className={`aspect-square bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-5xl font-bold group-hover:scale-110 transition-transform duration-500`}
                  >
                    {member.initials}
                  </div>
                  
                  {/* Social Links Overlay */}
                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5 text-white" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter className="w-5 h-5 text-white" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="w-5 h-5 text-white" />
                    </a>
                  </div>
                </div>

                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
