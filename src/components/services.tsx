"use client";

import { ScrollReveal } from "./scroll-reveal";
import { Card, CardContent } from "@/components/ui/card";
import {
  Palette,
  Code,
  Megaphone,
  Smartphone,
  TrendingUp,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Create a memorable brand that resonates with your audience through strategic design and storytelling.",
    color: "text-primary",
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Build fast, responsive, and scalable websites using cutting-edge technologies and best practices.",
    color: "text-secondary",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Reach your target audience with data-driven marketing strategies that deliver measurable results.",
    color: "text-accent",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Design and develop intuitive mobile applications that provide seamless user experiences.",
    color: "text-primary",
  },
  {
    icon: TrendingUp,
    title: "SEO Optimization",
    description:
      "Improve your search rankings and drive organic traffic with proven SEO strategies.",
    color: "text-secondary",
  },
  {
    icon: Zap,
    title: "Performance",
    description:
      "Optimize your digital presence for speed, efficiency, and exceptional user experience.",
    color: "text-accent",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to elevate your business
              and achieve your goals.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.1}>
              <Card className="group h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-card/50 backdrop-blur">
                <CardContent className="p-6 md:p-8">
                  <div
                    className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <service.icon
                      className={`w-7 h-7 md:w-8 md:h-8 ${service.color}`}
                    />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
