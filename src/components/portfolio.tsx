"use client";

import { ScrollReveal } from "./scroll-reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Modern online shopping experience with seamless checkout",
    tags: ["React", "Node.js", "Stripe"],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Brand Redesign",
    category: "Branding",
    description: "Complete visual identity overhaul for tech startup",
    tags: ["Design", "Strategy", "Marketing"],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Mobile Banking App",
    category: "Mobile App",
    description: "Secure and intuitive financial management on the go",
    tags: ["React Native", "Security", "UX"],
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "SaaS Dashboard",
    category: "Web Development",
    description: "Analytics platform with real-time data visualization",
    tags: ["Next.js", "TypeScript", "Charts"],
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Marketing Campaign",
    category: "Digital Marketing",
    description: "Multi-channel campaign driving 300% ROI increase",
    tags: ["SEO", "Social Media", "Analytics"],
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    title: "Restaurant Website",
    category: "Web Design",
    description: "Elegant online presence with reservation system",
    tags: ["Design", "Development", "CMS"],
    gradient: "from-yellow-500 to-orange-500",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Portfolio</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our latest projects and see how we've helped businesses
              achieve their digital goals.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.1}>
              <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl cursor-pointer h-full">
                {/* Image Placeholder with Gradient */}
                <div
                  className={`relative h-48 md:h-56 bg-gradient-to-br ${project.gradient} overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                      <ExternalLink className="w-6 h-6 text-gray-900" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/90 text-gray-900 hover:bg-white">
                      {project.category}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
