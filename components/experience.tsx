"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BriefcaseBusiness, Building2, GitBranch, Megaphone, TestTube2 } from "lucide-react"
import type { ReactNode } from "react"
import { FaAngular, FaHtml5, FaJs, FaNodeJs, FaPhp, FaPython } from "react-icons/fa"
import { SiAmazonwebservices, SiDocker, SiExpress, SiJest, SiLiquibase, SiMysql, SiNestjs, SiNextdotjs, SiPrisma, SiResend, SiStripe, SiTypescript } from "react-icons/si"

const toolIcons: Record<string, ReactNode> = {
  Angular: <FaAngular className="text-red-500" />,
  TypeScript: <SiTypescript className="text-blue-500" />,
  NestJS: <SiNestjs className="text-red-500" />,
  "Node.js": <FaNodeJs className="text-green-500" />,
  Prisma: <SiPrisma />,
  MySQL: <SiMysql className="text-sky-600" />,
  AWS: <SiAmazonwebservices className="text-orange-400" />,
  Docker: <SiDocker className="text-blue-500" />,
  "Azure DevOps": <GitBranch className="text-blue-500" />,
  Jest: <SiJest className="text-red-500" />,
  Playwright: <TestTube2 className="text-green-500" />,
  "Next.js": <SiNextdotjs />,
  Liquibase: <SiLiquibase className="text-blue-500" />,
  Resend: <SiResend />,
  Stripe: <SiStripe className="text-violet-500" />,
  JavaScript: <FaJs className="text-yellow-400" />,
  PHP: <FaPhp className="text-indigo-400" />,
  Python: <FaPython className="text-blue-400" />,
  "Express.js": <SiExpress />,
  "Microsoft SQL Server": <Building2 className="text-red-500" />,
  HTML: <FaHtml5 className="text-orange-500" />,
}

const softwareRoles = [
  {
    role: "Software Engineer",
    organization: "Panaceata (Pvt) Ltd",
    period: "Apr 2026 – Oct 2026",
    summary: "Contributed to a care-services platform during its move toward tenant-specific cloud hosting. My work spanned API and database changes, Angular features, and release support.",
    details: [
      "Helped adapt a serverless application into tenant-aware services hosted on AWS ECS.",
      "Implemented API and data-layer updates with NestJS, Node.js, TypeScript, Prisma and MySQL, with Liquibase for database changes.",
      "Delivered Angular interface updates and tenant-specific feature controls, using Amazon Cognito for account access.",
      "Worked with AWS infrastructure such as ECS, ECR, RDS, IAM, Systems Manager, Secrets Manager, EventBridge, CloudFormation and Application Load Balancer.",
      "Helped maintain Azure DevOps release pipelines, added Jest and Playwright tests, and used CloudWatch and DBeaver when investigating issues.",
      "Also supported the company website and its email and payment connections, and explored WhatsApp integration for an agriculture chatbot.",
    ],
    tools: ["Angular", "TypeScript", "NestJS", "Node.js", "Prisma", "MySQL", "Liquibase", "AWS", "Docker", "Azure DevOps", "Jest", "Playwright", "Next.js", "Resend", "Stripe"],
  },
  {
    role: "Software Engineer",
    organization: "MBSL Insurance Company Limited · Head Office",
    period: "Jan 2026 – Mar 2026",
    summary: "Worked across several insurance company web applications, improving internal HR workflows and customer-facing services.",
    details: [
      "Extended the HR information system with new features and updates to existing areas.",
      "Created interface improvements for the e-card service and customer relationship management system.",
      "Worked with the team across four applications using JavaScript, PHP, Python, Express.js, Microsoft SQL Server and HTML.",
    ],
    tools: ["JavaScript", "PHP", "Python", "Express.js", "Microsoft SQL Server", "HTML"],
  },
]

const experienceTabs = [
  { id: "software", label: "Software", icon: BriefcaseBusiness },
  { id: "banking", label: "Banking", icon: Building2 },
  { id: "marketing", label: "University Marketing", icon: Megaphone },
]

// Dates for these two entries were not included in the available portfolio or CV content.
const bankingPeriod = "Aug 2022 – Jan 2023"
const marketingPeriod = "Jun 2023 – May 2024"

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 bg-muted/20 px-6 py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Where I’ve contributed</p>
          <h2 className="mb-5 text-3xl font-bold md:text-4xl">Experience</h2>
          <p className="text-lg text-muted-foreground">Explore my software work, banking experience and university team involvement.</p>
        </div>

        <Tabs defaultValue="software" className="mx-auto max-w-4xl">
        <TabsList aria-label="Experience categories" className="mx-auto mb-8 grid h-auto w-full max-w-lg grid-cols-3 rounded-full border border-border bg-background/70 p-1">
          {experienceTabs.map(({ id, label, icon: Icon }) => (
            <TabsTrigger key={id} value={id} className="inline-flex h-auto gap-2 rounded-full px-3 py-2 text-xs sm:px-4 sm:text-sm">
              <Icon size={15} />{label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="software" className="space-y-4">
          {softwareRoles.map((item) => (
            <Card key={item.organization} className="group border-border bg-card transition-colors hover:border-primary/50">
              <CardContent className="p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3"><div className="rounded-xl bg-primary/10 p-2.5 text-primary"><BriefcaseBusiness size={19} /></div><div><h3 className="font-semibold text-foreground">{item.role}</h3><p className="text-sm text-muted-foreground">{item.organization}</p></div></div>
                  <span className="rounded-full border border-border bg-muted/70 px-3 py-1 text-xs font-medium text-muted-foreground">{item.period}</span>
                </div>
                <p className="mb-4 mt-4 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                <div className="mb-4 flex flex-wrap gap-2" aria-label={`Technologies used at ${item.organization}`}>
                  {item.tools.map((tool) => <span key={tool} role="img" title={tool} aria-label={tool} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-muted/70 text-lg text-foreground transition-colors hover:border-primary/50 hover:bg-primary/10">{toolIcons[tool]}</span>)}
                </div>
                <ul className="grid gap-x-8 gap-y-3 border-t border-border pt-5 md:grid-cols-2">
                  {item.details.map((detail) => <li key={detail} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{detail}</li>)}
                </ul>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="banking">
          <Card className="mx-auto max-w-3xl border-border bg-card"><CardContent className="flex gap-4 p-6 sm:p-8"><div className="h-fit rounded-xl bg-primary/10 p-3 text-primary"><Building2 size={21} /></div><div><p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">Banking</p><div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1"><h3 className="text-lg font-semibold">Trainee · People’s Bank</h3><span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">{bankingPeriod}</span></div><p className="mb-2 text-sm text-muted-foreground">Regional Head Office · Gampaha</p><p className="text-sm leading-relaxed text-muted-foreground">Completed a trainee placement in a professional banking environment, building communication and adaptability while learning how to contribute within an established team.</p></div></CardContent></Card>
        </TabsContent>

        <TabsContent value="marketing">
          <Card className="mx-auto max-w-3xl border-border bg-card"><CardContent className="flex gap-4 p-6 sm:p-8"><div className="h-fit rounded-xl bg-primary/10 p-3 text-primary"><Megaphone size={21} /></div><div><p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">University involvement</p><div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1"><h3 className="text-lg font-semibold">Employee · Moraspirit Marketing Pillar</h3><span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">{marketingPeriod}</span></div><p className="mb-2 text-sm text-muted-foreground">University of Moratuwa</p><p className="text-sm leading-relaxed text-muted-foreground">Contributed to university marketing initiatives as part of Moraspirit, collaborating with the team and strengthening communication and teamwork skills.</p></div></CardContent></Card>
        </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
