"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Cloud, Code2, Database, GitBranch, Server, TestTube2 } from "lucide-react"
import { shouldUseLocalTechLogo, techLogoFallback, techLogoUrl } from "@/lib/tech-logos"

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "Angular", icon: "angular", description: "Building application interfaces and connecting them to backend APIs." },
      { name: "React.js", icon: "react", description: "Creating interactive, reusable user interface components." },
      { name: "Next.js", icon: "nextdotjs", description: "Developing and maintaining a production company website." },
      { name: "TypeScript", icon: "typescript", description: "Writing typed frontend and backend application code." },
      { name: "JavaScript", icon: "javascript", description: "Building web application features and integrations." },
      { name: "HTML & CSS", icon: "html5", description: "Structuring pages and styling responsive interfaces." },
      { name: "Tailwind CSS", icon: "tailwindcss", description: "Styling application interfaces with utility classes." },
      { name: "Bootstrap", icon: "bootstrap", description: "Building responsive web layouts." },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "NestJS", icon: "nestjs", description: "Creating structured backend services and REST APIs." },
      { name: "Node.js", icon: "nodedotjs", description: "Developing server-side application features." },
      { name: "Express.js", icon: "express", description: "Building web services and API endpoints." },
      { name: "Django", icon: "django", description: "Developing Python web applications." },
      { name: "Laravel", icon: "laravel", description: "Building backend applications with PHP." },
      { name: "ASP.NET Core", icon: "dotnet", description: "Building web APIs and application services." },
      { name: "PHP", icon: "php", description: "Developing server-side web application features." },
      { name: "Python", icon: "python", description: "Working across web applications and integrations." },
      { name: "Java", icon: "openjdk", description: "Programming language used in my broader development toolkit." },
    ],
  },
  {
    title: "Databases & Data",
    icon: Database,
    skills: [
      { name: "MySQL", icon: "mysql", description: "Relational database used with backend services." },
      { name: "Microsoft SQL Server", icon: "microsoftsqlserver", description: "Relational database used across business applications." },
      { name: "PostgreSQL", icon: "postgresql", description: "Relational database used in application projects." },
      { name: "MongoDB", icon: "mongodb", description: "Document database used in full-stack projects." },
      { name: "SQLite", icon: "sqlite", description: "Lightweight relational storage for application projects." },
      { name: "Prisma ORM", icon: "prisma", description: "Database access and schema work in Node.js services." },
      { name: "Liquibase", icon: "liquibase", description: "Managing and applying database schema changes." },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      { name: "AWS", icon: "amazonwebservices", description: "Using ECS, ECR, Lambda, SAM, RDS, IAM, Cognito, SES and related services." },
      { name: "Docker", icon: "docker", description: "Building container images for cloud deployments." },
      { name: "Azure DevOps", icon: "azuredevops", description: "Maintaining CI/CD pipelines for automated releases." },
      { name: "CloudFormation", icon: "amazonwebservices", description: "Working with infrastructure defined for AWS deployments." },
      { name: "Feature flags", icon: "git", description: "Controlling feature availability for individual tenants." },
    ],
  },
  {
    title: "Testing",
    icon: TestTube2,
    skills: [
      { name: "Jest", icon: "jest", description: "Writing unit tests for application code." },
      { name: "Playwright", icon: "playwright", description: "Automating end-to-end browser tests." },
    ],
  },
  {
    title: "Tools",
    icon: GitBranch,
    skills: [
      { name: "Postman", icon: "postman", description: "Exploring and testing API requests." },
      { name: "Git & GitHub", icon: "github", description: "Tracking code changes and collaborating on repositories." },
      { name: "DBeaver", icon: "dbeaver", description: "Inspecting databases and investigating application data." },
      { name: "Stripe", icon: "stripe", description: "Integrating payment flows and webhook handling." },
      { name: "Resend", icon: "resend", description: "Connecting application email delivery." },
      { name: "Cloudinary", icon: "cloudinary", description: "Managing media assets in web application projects." },
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 px-6 py-24">
      <div className="container mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">What I work with</p>
          <h2 className="mb-5 text-3xl font-bold md:text-4xl">Skills & Technologies</h2>
          <p className="text-lg text-muted-foreground">Tools and technologies I’ve applied across software, cloud and product work.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category) => (
            <Card key={category.title} className="group border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
              <CardContent className="p-6 sm:p-7">
                <h3 className="mb-6 flex items-center gap-3 text-xl font-semibold text-primary"><category.icon size={21} />{category.title}</h3>
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="flex items-center gap-3 rounded-xl border border-border p-3.5 transition-all duration-200 hover:translate-x-1 hover:border-primary/50 hover:bg-primary/5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105"><img src={shouldUseLocalTechLogo(skill.name) ? techLogoFallback(skill.name) : techLogoUrl(skill.icon)} alt="" aria-hidden="true" loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = techLogoFallback(skill.name) }} className="h-6 w-6 object-contain" /></span>
                      <span className="min-w-0"><span className="block font-medium">{skill.name}</span><span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{skill.description}</span></span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
