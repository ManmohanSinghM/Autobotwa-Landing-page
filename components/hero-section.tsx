import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle, Zap, Shield } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Gradient orb accent */}
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 -left-40 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        {/* Header */}
        <header className="flex items-center justify-between py-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <MessageCircle className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">SupportAI</span>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#pricing" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Pricing
            </a>
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Documentation
            </a>
          </nav>
          <Button variant="outline" size="sm" className="hidden md:inline-flex bg-transparent">
            Log in
          </Button>
        </header>

        {/* Hero Content */}
        <div className="mt-20 grid items-center gap-12 lg:mt-32 lg:grid-cols-2 lg:gap-16">
          {/* Left side - Text content */}
          <div className="flex flex-col items-start">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
              <Zap className="h-3.5 w-3.5 text-primary" />
              <span>AI-Powered Customer Support</span>
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Automate Your Customer Support
            </h1>

            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
              AI-powered responses for WhatsApp. Resolve customer queries instantly, 24/7, while your team focuses on
              what matters most.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button size="lg" className="group gap-2 px-8">
                Get Started
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="ghost" size="lg" className="text-muted-foreground">
                View Demo
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex items-center gap-6 border-t border-border pt-8">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">Enterprise-grade security</span>
              </div>
              <div className="hidden h-4 w-px bg-border sm:block" />
              <div className="hidden sm:block">
                <span className="text-sm text-muted-foreground">
                  Trusted by <span className="font-medium text-foreground">2,000+</span> businesses
                </span>
              </div>
            </div>
          </div>

          {/* Right side - Dashboard preview */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-xl border border-border bg-card p-2 shadow-2xl shadow-primary/5">
              <div className="overflow-hidden rounded-lg">
                <img
                  src="/modern-saas-dashboard-with-chat-conversations--ana.jpg.jpg"
                  alt="SupportAI Dashboard Preview"
                  className="h-auto w-full object-cover"
                />
              </div>
              {/* Floating metric card */}
              <div className="absolute -left-4 bottom-8 rounded-lg border border-border bg-card p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Response Time</p>
                    <p className="text-xl font-bold text-foreground">{"< 2s"}</p>
                  </div>
                </div>
              </div>
              {/* Floating resolution card */}
              <div className="absolute -right-4 top-8 rounded-lg border border-border bg-card p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <MessageCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Auto-resolved</p>
                    <p className="text-xl font-bold text-foreground">85%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
