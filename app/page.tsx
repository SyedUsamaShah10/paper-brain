"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Check,
  Upload,
  Brain,
  Lock,
  Zap,
  Globe,
  Code,
  Play,
  ChevronRight,
  Sparkles,
  FileText,
  MessageSquare,
  ArrowRight,
  Search
} from "lucide-react";
import Link from "next/link";

export default function PaperBrainLanding() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Brain className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">PaperBrain</span>
              </div>

              <div className="hidden md:flex items-center gap-8">
                <a
                  href="#features"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Features
                </a>
                <a
                  href="#how-it-works"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  How it Works
                </a>
                <a
                  href="#pricing"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Pricing
                </a>
                <a
                  href="#faq"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  FAQ
                </a>
              </div>

              <div className="flex items-center gap-4">
                {/* <Button variant="ghost" size="icon" onClick={() => setIsDark(!isDark)} className="rounded-full">
                  {isDark ? "🌞" : "🌙"}
                </Button> */}
                <Button
                  asChild
                  variant="ghost"
                  className="hidden sm:inline-flex"
                >
                  <Link href="/auth/login">Log in</Link>
                </Button>
                <Button>Get Started</Button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
          {/* Gradient Orbs */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-indigo-500/20 blur-[128px] animate-pulse" />
            <div className="absolute top-20 right-1/4 h-96 w-96 rounded-full bg-purple-500/20 blur-[128px] animate-pulse [animation-delay:2s]" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm border border-primary/20">
                  <Sparkles className="h-4 w-4" />
                  <span>Powered by GPT-5</span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                  Chat with Your Documents Using AI
                </h1>

                <p className="text-xl text-muted-foreground text-pretty max-w-2xl">
                  Upload PDFs, DOCs, and more. Get instant answers powered by
                  GPT-5. Transform how you interact with your documents.
                </p>

                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="text-base h-12 px-8">
                    Start Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-base h-12 px-8 bg-transparent"
                  >
                    <Play className="mr-2 h-4 w-4" />
                    Watch Demo
                  </Button>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <Badge variant="secondary" className="px-4 py-2 text-sm">
                    <Check className="mr-2 h-4 w-4" />
                    GPT-5 Powered
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 text-sm">
                    <Check className="mr-2 h-4 w-4" />
                    10k+ Users
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 text-sm">
                    <Check className="mr-2 h-4 w-4" />
                    99.9% Uptime
                  </Badge>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 shadow-2xl">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                     <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                        <Search className="h-4 w-4 text-primary-foreground" />
                      </div>
                      <div className="flex-1 rounded-2xl bg-primary/10 p-4">
                        <p className="text-sm">
                          What are the key findings in this research paper?
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                        <Brain className="h-4 w-4 text-primary-foreground" />
                      </div>
                      <div className="flex-1 rounded-2xl bg-muted p-4 space-y-2">
                        <p className="text-sm">
                          Based on your document, the key findings are:
                        </p>
                        <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                          <li>Finding one from page 3</li>
                          <li>Finding two from page 7</li>
                          <li>Finding three from page 12</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Logos Section */}
        <section className="py-12 border-y border-border/50 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm text-muted-foreground mb-8">
              Trusted by teams at
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
              {["Google", "Meta", "Amazon", "Microsoft", "Apple"].map(
                (company) => (
                  <div key={company} className="text-2xl font-bold">
                    {company}
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Everything you need to unlock your documents
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Powerful features designed to help you get the most out of your
                documents
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: FileText,
                  title: "Multi-Format Support",
                  description:
                    "PDF, DOCX, TXT, CSV and more. Upload any document format and start chatting instantly.",
                },
                {
                  icon: Brain,
                  title: "AI-Powered Answers",
                  description:
                    "Get accurate responses with source citations. Know exactly where information comes from.",
                },
                {
                  icon: Lock,
                  title: "Secure & Private",
                  description:
                    "Your documents stay encrypted and private. We never train our models on your data.",
                },
                {
                  icon: Zap,
                  title: "Lightning Fast",
                  description:
                    "Get answers in seconds, not hours. Our optimized AI delivers instant results.",
                },
                {
                  icon: Globe,
                  title: "Multi-Language",
                  description:
                    "Support for 50+ languages. Chat with documents in any language you need.",
                },
                {
                  icon: Code,
                  title: "API Access",
                  description:
                    "Integrate into your own applications with our developer-friendly API.",
                },
              ].map((feature, i) => (
                <Card
                  key={i}
                  className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group"
                >
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 sm:py-32 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                How it works
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Get started in three simple steps
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connecting lines */}
              <div className="hidden md:block absolute top-1/4 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-primary via-primary to-primary opacity-30" />

              {[
                {
                  step: "01",
                  icon: Upload,
                  title: "Upload Documents",
                  description:
                    "Drag and drop your PDFs, DOCs, or any supported format",
                },
                {
                  step: "02",
                  icon: Brain,
                  title: "AI Processes & Indexes",
                  description:
                    "Our AI analyzes and understands your document content",
                },
                {
                  step: "03",
                  icon: MessageSquare,
                  title: "Start Chatting",
                  description:
                    "Ask questions and get instant, accurate answers",
                },
              ].map((step, i) => (
                <div key={i} className="relative">
                  <Card className="bg-card border-border/50 text-center">
                    <CardHeader>
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                        {step.step}
                      </div>
                      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <step.icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-xl">{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {step.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Section */}
        <section className="py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm p-4 shadow-2xl">
              <img
                src="/img6.jpg"
                alt="PaperBrain Demo"
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 sm:py-32 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Simple, transparent pricing
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Choose the plan that's right for you
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: "Free",
                  price: "$0",
                  description: "Perfect for trying out PaperBrain",
                  features: [
                    "5 documents per month",
                    "100 questions per month",
                    "PDF & TXT support",
                    "Email support",
                    "7-day history",
                  ],
                  cta: "Get Started",
                  popular: false,
                },
                {
                  name: "Pro",
                  price: "$19",
                  description: "For individuals and small teams",
                  features: [
                    "Unlimited documents",
                    "Unlimited questions",
                    "All file formats",
                    "Priority support",
                    "Unlimited history",
                    "API access",
                    "Advanced AI models",
                  ],
                  cta: "Start Free Trial",
                  popular: true,
                },
                {
                  name: "Enterprise",
                  price: "Custom",
                  description: "For large organizations",
                  features: [
                    "Everything in Pro",
                    "Custom AI training",
                    "Dedicated support",
                    "SLA guarantee",
                    "SSO & SAML",
                    "On-premise deployment",
                    "Custom integrations",
                  ],
                  cta: "Contact Sales",
                  popular: false,
                },
              ].map((plan, i) => (
                <Card
                  key={i}
                  className={`relative ${
                    plan.popular
                      ? "border-primary shadow-xl scale-105"
                      : "border-border/50"
                  } bg-card`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-0 right-0 mx-auto w-fit">
                      <Badge className="bg-primary text-primary-foreground px-4 py-1">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.price !== "Custom" && (
                        <span className="text-muted-foreground">/month</span>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {plan.cta}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Loved by thousands
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                See what our users have to say
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  quote:
                    "PaperBrain has transformed how I research. I can now process dozens of papers in minutes instead of hours.",
                  author: "Sarah Chen",
                  role: "PhD Candidate, MIT",
                  avatar: "SC",
                },
                {
                  quote:
                    "The best AI document tool I've used. The accuracy of responses and source citations is incredible.",
                  author: "Michael Rodriguez",
                  role: "Research Director, Stanford",
                  avatar: "MR",
                },
                {
                  quote:
                    "We use PaperBrain across our entire legal team. It's saved us countless hours of document review.",
                  author: "Emily Watson",
                  role: "Partner, Wilson & Associates",
                  avatar: "EW",
                },
              ].map((testimonial, i) => (
                <Card
                  key={i}
                  className="bg-card/50 backdrop-blur-sm border-border/50"
                >
                  <CardHeader>
                    <CardDescription className="text-base italic">
                      "{testimonial.quote}"
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-sm">
                        {testimonial.author}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 sm:py-32 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Frequently asked questions
              </h2>
              <p className="text-xl text-muted-foreground">
                Everything you need to know about PaperBrain
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {[
                {
                  question: "How does PaperBrain work?",
                  answer:
                    "PaperBrain uses advanced AI models like GPT-5 to analyze and understand your documents. When you upload a document, we process and index the content, allowing you to ask questions and receive accurate answers with source citations.",
                },
                {
                  question: "What file formats are supported?",
                  answer:
                    "We support a wide range of formats including PDF, DOCX, DOC, TXT, CSV, and more. Our Pro plan includes support for all file formats.",
                },
                {
                  question: "Is my data secure?",
                  answer:
                    "Absolutely. All documents are encrypted in transit and at rest. We never train our AI models on your data, and you maintain full ownership of your content. We're SOC 2 Type II certified.",
                },
                {
                  question: "Can I cancel anytime?",
                  answer:
                    "Yes, you can cancel your subscription at any time. No questions asked, no long-term contracts.",
                },
                {
                  question: "Do you offer refunds?",
                  answer:
                    "We offer a 30-day money-back guarantee. If you're not satisfied with PaperBrain, contact us for a full refund.",
                },
                {
                  question: "Can I use PaperBrain for my team?",
                  answer:
                    "Yes! Our Enterprise plan is designed for teams and includes features like SSO, shared workspaces, and centralized billing. Contact our sales team for details.",
                },
              ].map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="bg-card border border-border/50 px-6 rounded-lg"
                >
                  <AccordionTrigger className="text-left hover:no-underline">
                    <span className="font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 sm:px-16 sm:py-24 text-center">
              <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-primary-foreground/10 blur-[128px]" />
                <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-primary-foreground/10 blur-[128px]" />
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6 text-balance">
                Ready to transform your documents?
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Join thousands of users who are already saving time with
                AI-powered document chat
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-base h-12 px-8"
                >
                  Start Free Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base h-12 px-8 bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10"
                >
                  Contact Sales
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/50 bg-muted/30 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              <div>
                <h3 className="font-semibold mb-4">Product</h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      API
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Changelog
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      About
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Blog
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Careers
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Press
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Resources</h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Community
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Legal</h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Privacy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Terms
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Security
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Compliance
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-border/50">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <Brain className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="font-bold">PaperBrain</span>
                </div>

                <p className="text-sm text-muted-foreground">
                  © 2026 PaperBrain. All rights reserved.
                </p>

                <div className="flex gap-4">
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span className="sr-only">Twitter</span>
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  </a>
                  <a
                    href="https://github.com/SyedUsamaShah10"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span className="sr-only">GitHub</span>
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/syed-usama-shah-b66450263/"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span className="sr-only">LinkedIn</span>
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
