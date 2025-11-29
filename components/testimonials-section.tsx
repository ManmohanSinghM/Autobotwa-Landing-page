import { Quote } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    quote:
      "This tool transformed our customer support. Response times dropped by 80% and customer satisfaction is at an all-time high.",
    name: "Sarah Chen",
    title: "Head of Support, TechFlow",
    avatar: "/professional-woman-headshot.png.png",
  },
  {
    quote:
      "The bulk messaging feature alone saved us 20 hours per week. It's like having an extra team member working 24/7.",
    name: "Marcus Johnson",
    title: "Operations Manager, ScaleUp",
    avatar: "/professional-man-headshot.png.png",
  },
  {
    quote:
      "Finally, an AI that actually understands context. Our customers can't tell the difference between bot and human responses.",
    name: "Emily Rodriguez",
    title: "CEO, GrowthLabs",
    avatar: "/professional-woman-executive-headshot.png.png",
  },
]

export function TestimonialsSection() {
  return (
    <section className="relative border-t border-border bg-background py-24">
      {/* Subtle gradient accent */}
      <div className="absolute right-1/4 top-0 h-64 w-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Testimonials</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Trusted by teams worldwide
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            See what our customers have to say about their experience.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="group relative rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Quote icon */}
              <Quote className="mb-4 h-8 w-8 text-primary/40" />

              {/* Quote text */}
              <blockquote className="text-pretty leading-relaxed text-muted-foreground">
                "{testimonial.quote}"
              </blockquote>

              {/* Author info */}
              <div className="mt-6 flex items-center gap-4">
                <Image
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full border border-border object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </div>

              {/* Hover accent line */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
