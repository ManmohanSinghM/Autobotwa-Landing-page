import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const tiers = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for small businesses getting started with automation.",
    features: [
      "Up to 1,000 messages/month",
      "1 WhatsApp number",
      "Basic auto-replies",
      "Email support",
      "7-day message history",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$79",
    period: "/month",
    description: "For growing teams that need advanced features and analytics.",
    features: [
      "Up to 10,000 messages/month",
      "3 WhatsApp numbers",
      "AI-powered responses",
      "Bulk messaging",
      "Detailed analytics",
      "Priority support",
      "30-day message history",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/month",
    description: "Custom solutions for large organizations with high volume needs.",
    features: [
      "Unlimited messages",
      "Unlimited WhatsApp numbers",
      "Advanced AI customization",
      "API access",
      "Dedicated account manager",
      "Custom integrations",
      "Unlimited message history",
      "SLA guarantee",
    ],
    highlighted: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative border-t border-border bg-background py-24">
      {/* Subtle gradient accent */}
      <div className="absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Pricing</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Choose the plan that fits your business. Upgrade or downgrade anytime.
          </p>
        </div>

        {/* Pricing grid */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`group relative flex flex-col rounded-xl border p-8 transition-all duration-300 hover:shadow-lg ${
                tier.highlighted
                  ? "border-primary bg-card shadow-lg shadow-primary/10"
                  : "border-border bg-card hover:border-primary/50 hover:shadow-primary/5"
              }`}
            >
              {/* Popular badge for highlighted tier */}
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier header */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground">{tier.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                <span className="text-muted-foreground">{tier.period}</span>
              </div>

              {/* Features list */}
              <ul className="mb-8 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        tier.highlighted ? "bg-primary/20" : "bg-primary/10"
                      }`}
                    >
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                className={`w-full ${
                  tier.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-card text-foreground border border-border hover:bg-primary/10 hover:border-primary/50"
                }`}
                size="lg"
              >
                Subscribe
              </Button>

              {/* Hover accent line */}
              <div
                className={`absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent transition-opacity duration-300 ${
                  tier.highlighted ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
