import { MessageSquare, Send, BarChart3 } from "lucide-react"

const features = [
  {
    icon: MessageSquare,
    title: "24/7 Auto Reply",
    description:
      "Never miss a customer query. Our AI responds instantly to messages around the clock, ensuring your customers always feel heard.",
  },
  {
    icon: Send,
    title: "Bulk Messaging",
    description:
      "Reach thousands of customers at once with personalized bulk messages. Perfect for announcements, promotions, and updates.",
  },
  {
    icon: BarChart3,
    title: "Detailed Analytics",
    description:
      "Track response times, customer satisfaction, and conversation trends with comprehensive dashboards and real-time insights.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative border-t border-border bg-background py-24">
      {/* Subtle gradient accent */}
      <div className="absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Features</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to scale support
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Powerful tools to automate, engage, and understand your customers better.
          </p>
        </div>

        {/* Features grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50 hover:bg-card/80 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Icon container */}
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{feature.description}</p>

              {/* Hover accent line */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
