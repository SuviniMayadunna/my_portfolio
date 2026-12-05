import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, School, Sparkles } from "lucide-react"

const education = [
  {
    icon: GraduationCap,
    degree: "BSc (Hons) in Information Technology and Management",
    institution: "University of Moratuwa",
    period: "2023 – Present",
    detail: "Undergraduate studies in information technology and management.",
  },
  {
    icon: School,
    degree: "G.C.E. Advanced Level",
    institution: "Rathnavali Balika Vidyalaya, Gampaha",
    period: "2021 · Commerce stream",
    detail: "Island rank 14 · District rank 3 · Z-score 2.4343",
  },
]

export function About() {
  return (
    <section id="about" className="px-6 py-24 scroll-mt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">A little about me</p>
          <h2 className="mb-5 text-3xl font-bold md:text-4xl">Curious by nature, driven to build</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            I’m an Information Technology and Management undergraduate at the University of Moratuwa, interested in building reliable, user-focused software. I enjoy taking ideas from problem discovery through thoughtful design to working applications.
          </p>
        </div>

        <div className="mb-20 grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="space-y-5">
            <h3 className="flex items-center gap-2 text-2xl font-semibold"><Sparkles className="text-primary" size={21} /> My journey</h3>
            <p className="leading-relaxed text-muted-foreground">
              My academic path began with a strong result at the G.C.E. Advanced Level and has grown into hands-on work across software and hardware projects. I’ve contributed to full-stack applications, cloud deployments, and production features during my software engineering internships.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              I enjoy solving practical problems, learning new technologies, and working with teams to ship thoughtful software. My experience spans frontend and backend development, cloud infrastructure, and the practices that help teams deliver and support reliable applications.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-xl shadow-primary/5">
            <img alt="Illustration of a developer working at a computer" width="700" height="460" src="https://mir-s3-cdn-cf.behance.net/project_modules/disp/601014116770475.6068beff4640a.gif" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          </div>
        </div>

        <div id="education" className="scroll-mt-24">
          <div className="mb-8 text-center"><p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Academic background</p><h3 className="text-2xl font-bold md:text-3xl">Education</h3></div>
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {education.map((item) => (
              <Card key={item.degree} className="group border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="flex gap-4 p-6">
                  <div className="h-fit rounded-2xl bg-primary/10 p-3 text-primary transition-transform group-hover:scale-110"><item.icon size={22} /></div>
                  <div><p className="mb-1 text-sm text-primary">{item.period}</p><h4 className="mb-2 font-semibold leading-snug">{item.degree}</h4><p className="mb-3 text-sm text-muted-foreground">{item.institution}</p><p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
