"use client"

import { Card, CardContent } from "@/components/ui/card"
import {
  FaAngular,
  FaCss3Alt,
  FaHtml5,
  FaJava,
  FaJs,
  FaNodeJs,
  FaPhp,
  FaPython,
  FaReact,
} from "react-icons/fa"
import {
  SiAmazonwebservices,
  SiBootstrap,
  SiCloudinary,
  SiDbeaver,
  SiDjango,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiGit,
  SiGithub,
  SiJest,
  SiLaravel,
  SiLiquibase,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiResend,
  SiSqlite,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si"
import { Cloud, Code2, Database, GitBranch, Server, TestTube2 } from "lucide-react"

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "Angular", icon: <FaAngular className="text-red-500" />, description: "Building application interfaces and connecting them to backend APIs." },
      { name: "React.js", icon: <FaReact className="text-sky-400" />, description: "Creating interactive, reusable user interface components." },
      { name: "Next.js", icon: <SiNextdotjs />, description: "Developing and maintaining a production company website." },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-500" />, description: "Writing typed frontend and backend application code." },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" />, description: "Building web application features and integrations." },
      { name: "HTML & CSS", icon: <span className="flex gap-1"><FaHtml5 className="text-orange-500" /><FaCss3Alt className="text-blue-500" /></span>, description: "Structuring pages and styling responsive interfaces." },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" />, description: "Styling application interfaces with utility classes." },
      { name: "Bootstrap", icon: <SiBootstrap className="text-violet-500" />, description: "Building responsive web layouts." },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "NestJS", icon: <SiNestjs className="text-red-500" />, description: "Creating structured backend services and REST APIs." },
      { name: "Node.js", icon: <FaNodeJs className="text-green-500" />, description: "Developing server-side application features." },
      { name: "Express.js", icon: <SiExpress />, description: "Building web services and API endpoints." },
      { name: "Django", icon: <SiDjango className="text-green-600" />, description: "Developing Python web applications." },
      { name: "Laravel", icon: <SiLaravel className="text-red-500" />, description: "Building backend applications with PHP." },
      { name: "ASP.NET Core", icon: <SiDotnet className="text-purple-500" />, description: "Building web APIs and application services." },
      { name: "PHP", icon: <FaPhp className="text-indigo-400" />, description: "Developing server-side web application features." },
      { name: "Python", icon: <FaPython className="text-blue-400" />, description: "Working across web applications and integrations." },
      { name: "Java", icon: <FaJava className="text-orange-500" />, description: "Programming language used in my broader development toolkit." },
    ],
  },
  {
    title: "Databases & Data",
    icon: Database,
    skills: [
      { name: "MySQL", icon: <SiMysql className="text-sky-600" />, description: "Relational database used with backend services." },
      { name: "Microsoft SQL Server", icon: <Database className="text-red-500" />, description: "Relational database used across business applications." },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-500" />, description: "Relational database used in application projects." },
      { name: "MongoDB", icon: <SiMongodb className="text-green-500" />, description: "Document database used in full-stack projects." },
      { name: "SQLite", icon: <SiSqlite />, description: "Lightweight relational storage for application projects." },
      { name: "Prisma ORM", icon: <SiPrisma />, description: "Database access and schema work in Node.js services." },
      { name: "Liquibase", icon: <SiLiquibase className="text-blue-500" />, description: "Managing and applying database schema changes." },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      { name: "AWS", icon: <SiAmazonwebservices className="text-orange-400" />, description: "Using ECS, ECR, Lambda, SAM, RDS, IAM, Cognito, SES and related services." },
      { name: "Docker", icon: <SiDocker className="text-blue-500" />, description: "Building container images for cloud deployments." },
      { name: "Azure DevOps", icon: <GitBranch className="text-blue-500" />, description: "Maintaining CI/CD pipelines for automated releases." },
      { name: "CloudFormation", icon: <Cloud className="text-orange-400" />, description: "Working with infrastructure defined for AWS deployments." },
      { name: "Feature flags", icon: <GitBranch className="text-primary" />, description: "Controlling feature availability for individual tenants." },
    ],
  },
  {
    title: "Testing",
    icon: TestTube2,
    skills: [
      { name: "Jest", icon: <SiJest className="text-red-500" />, description: "Writing unit tests for application code." },
      { name: "Playwright", icon: <TestTube2 className="text-green-500" />, description: "Automating end-to-end browser tests." },
    ],
  },
  {
    title: "Tools",
    icon: GitBranch,
    skills: [
      { name: "Postman", icon: <SiPostman className="text-orange-500" />, description: "Exploring and testing API requests." },
      { name: "Git & GitHub", icon: <span className="flex gap-1"><SiGit className="text-orange-500" /><SiGithub /></span>, description: "Tracking code changes and collaborating on repositories." },
      { name: "DBeaver", icon: <SiDbeaver className="text-amber-500" />, description: "Inspecting databases and investigating application data." },
      { name: "Stripe", icon: <SiStripe className="text-violet-500" />, description: "Integrating payment flows and webhook handling." },
      { name: "Resend", icon: <SiResend />, description: "Connecting application email delivery." },
      { name: "Cloudinary", icon: <SiCloudinary className="text-blue-500" />, description: "Managing media assets in web application projects." },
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
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center text-2xl transition-transform duration-200 group-hover:scale-105">{skill.icon}</span>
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
