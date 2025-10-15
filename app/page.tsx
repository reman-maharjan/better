"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Logo } from "@/components/logo"
import { ModeSwitcher } from "@/components/ui/mode-switcher"
import { ArrowRight, Boxes, FileText, LayoutGrid, Users } from "lucide-react"

const features = [
  {
    title: "Components",
    description: "Composable UI blocks for building docs fast.",
    icon: Boxes,
  },
  {
    title: "Content Management",
    description: "MDX-first authoring with versioned content.",
    icon: FileText,
  },
  {
    title: "Team & Users",
    description: "Role-based access and collaboration.",
    icon: Users,
  },
  {
    title: "Website Builder",
    description: "Ship a beautiful docs site with ease.",
    icon: LayoutGrid,
  },
]

export default function LandingPage() {
  return (
    <div className="relative">
      {/* Top bar */}
      <div className="sticky top-0 z-10 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Logo className="h-5" />
            <span className="sr-only">Better</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" className="hidden sm:inline-flex">Log in</Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="hidden sm:inline-flex">Get started</Button>
            </Link>
            <ModeSwitcher />
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
            Fumadocs-inspired landing
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            Build delightful docs with
            <span className="bg-gradient-to-tr from-[#9B99FE] to-[#2BC8B7] bg-clip-text text-transparent"> Fumadocs</span>
          </h1>
          <p className="text-pretty text-muted-foreground">
            A clean, modern landing designed for documentation products. Drop in your
            own content and you are ready to launch.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/register">
              <Button size="lg" className="gap-1">
                Get started
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">Live preview</Button>
            </Link>
          </div>
        </div>

        <div className="relative">
          <Card className="overflow-hidden border-input bg-background/40 shadow-lg">
            <CardContent className="p-0">
              {/* Replace the src below with your provided image placed in /public */}
              <Image
                src="/fumadocs-landing.png"
                alt="Fumadocs sidebar preview"
                width={720}
                height={540}
                className="h-auto w-full"
                priority
              />
            </CardContent>
          </Card>
          <div className="pointer-events-none absolute -inset-8 -z-10 blur-3xl">
            <div className="h-full w-full rounded-[2rem] bg-gradient-to-tr from-[#9B99FE]/25 to-[#2BC8B7]/25" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 md:pb-28">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="h-full">
              <CardContent className="flex h-full flex-col gap-3 p-6">
                <div className="flex size-10 items-center justify-center rounded-md bg-secondary">
                  <Icon className="size-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold leading-none">{title}</h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
