"use client";

import { ScrollReveal } from "./scroll-reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    content:
      "Working with this agency transformed our digital presence. Their creativity and attention to detail exceeded all expectations. Our conversion rate increased by 250%!",
    rating: 5,
    avatar: "SJ",
  },
  {
    name: "Michael Chen",
    role: "Founder, GrowthLabs",
    content:
      "The team delivered a stunning website that perfectly captures our brand. Professional, responsive, and incredibly talented. Highly recommended!",
    rating: 5,
    avatar: "MC",
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director, Innovate Co.",
    content:
      "From concept to launch, the process was seamless. They understood our vision and brought it to life with exceptional design and functionality.",
    rating: 5,
    avatar: "ER",
  },
  {
    name: "David Thompson",
    role: "Owner, Local Bistro",
    content:
      "Our new website has brought in so many customers! The design is beautiful and easy to use. Best investment we've made for our business.",
    rating: 5,
    avatar: "DT",
  },
  {
    name: "Lisa Park",
    role: "VP of Product, DataFlow",
    content:
      "Outstanding work on our mobile app. The user experience is flawless, and our customers love it. The team went above and beyond.",
    rating: 5,
    avatar: "LP",
  },
  {
    name: "James Wilson",
    role: "Director, Creative Studio",
    content:
      "Exceptional branding work that truly differentiates us in the market. The strategic approach and creative execution were top-notch.",
    rating: 5,
    avatar: "JW",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Client <span className="gradient-text">Testimonials</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our clients have to
              say about working with us.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.name} delay={index * 0.1}>
              <Card className="h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl bg-card/50 backdrop-blur relative overflow-hidden group">
                {/* Quote Icon Background */}
                <div className="absolute top-0 right-0 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Quote className="w-32 h-32 text-primary" />
                </div>

                <CardContent className="p-6 md:p-8 relative">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-muted-foreground mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-bold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                    </div>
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
