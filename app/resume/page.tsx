import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { getResumeData } from "@/lib/resume"
import {
  IconMail,
  IconMapPin,
  IconWorld,
  IconBrandLinkedin,
} from "@tabler/icons-react"

export default function ResumePage() {
  const resume = getResumeData()

  const initials = resume.personalInfo.name.split(' ').map((n: string) => n[0]).join('')

  const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <div className="flex items-center gap-3 mb-6">
      <span
        className="text-[10px] font-bold tracking-[0.2em] uppercase"
        style={{ color: "var(--muted-foreground)" }}
      >
        {children}
      </span>
      <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
    </div>
  )

  const ProgressBar = ({ name, level }: { name: string; level: number }) => (
    <div className="space-y-1.5">
      <div className="flex justify-between items-baseline">
        <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{name}</span>
        <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
          {["Beginner", "Basic", "Intermediate", "Advanced", "Expert"][level - 1]}
        </span>
      </div>
      <div
        className="h-1 rounded-full w-full"
        style={{ background: "var(--border)" }}
      >
        <div
          className="h-1 rounded-full transition-all duration-700"
          style={{
            width: `${(level / 5) * 100}%`,
            background: "var(--foreground)",
          }}
        />
      </div>
    </div>
  )

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col">
            <div className="max-w-5xl mx-auto w-full px-4 lg:px-8 py-8 space-y-10">

              {/* ── HERO ── */}
              <header className="relative pb-8" style={{ borderBottom: "1px solid var(--border)" }}>
                {/* Decorative accent line */}
                <div
                  className="absolute top-0 left-0 h-0.5 w-16"
                  style={{ background: "var(--foreground)" }}
                />

                <div className="flex flex-col sm:flex-row items-start gap-8 pt-6">
                  {/* Geometric monogram */}
                  <div className="relative shrink-0 select-none">
                    {/* Outer rotated square */}
                    <div
                      className="absolute inset-0 rounded-sm"
                      style={{
                        border: "1px solid var(--border)",
                        transform: "rotate(8deg) scale(1.12)",
                      }}
                    />
                    {/* Inner square */}
                    <div
                      className="relative w-16 h-16 rounded-sm flex items-center justify-center"
                      style={{
                        border: "1.5px solid var(--foreground)",
                        background: "var(--background)",
                      }}
                    >
                      <span
                        className="text-xl font-bold tracking-tight"
                        style={{ color: "var(--foreground)", fontVariant: "small-caps" }}
                      >
                        {initials}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h1
                      className="text-4xl sm:text-5xl font-bold tracking-tight leading-none"
                      style={{ color: "var(--foreground)", letterSpacing: "-0.03em" }}
                    >
                      {resume.personalInfo.name}
                    </h1>
                    <p
                      className="text-base font-medium tracking-widest uppercase mt-2"
                      style={{ color: "var(--muted-foreground)", letterSpacing: "0.15em" }}
                    >
                      {resume.personalInfo.title}
                    </p>

                    {/* Contact row */}
                    <div className="flex flex-wrap gap-x-5 gap-y-2 pt-3">
                      {[
                        { icon: IconMapPin, value: resume.personalInfo.address },
                        { icon: IconMail, value: resume.personalInfo.email },
                        ...(resume.personalInfo.website ? [{ icon: IconWorld, value: resume.personalInfo.website }] : []),
                        ...(resume.personalInfo.linkedin ? [{ icon: IconBrandLinkedin, value: resume.personalInfo.linkedin }] : []),
                      ].map(({ icon: Icon, value }, i) => (
                        <span key={i} className="flex items-center gap-1.5 text-xs" style={{ color: "var(--muted-foreground)" }}>
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          {value}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </header>

              {/* ── MAIN GRID ── */}
              <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-12">

                {/* LEFT — primary content */}
                <div className="space-y-12 min-w-0">

                  {/* Summary */}
                  <section>
                    <SectionLabel>Profile</SectionLabel>
                    <p
                      className="text-base leading-relaxed"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {resume.summary}
                    </p>
                  </section>

                  {/* Experience — vertical timeline */}
                  <section>
                    <SectionLabel>Experience</SectionLabel>
                    <div className="relative">
                      {/* Vertical rail */}
                      <div
                        className="absolute left-[7px] top-2 bottom-2 w-px"
                        style={{ background: "var(--border)" }}
                      />

                      <div className="space-y-10">
                        {resume.experience.map((exp, index) => (
                          <div key={index} className="relative pl-8">
                            {/* Timeline node */}
                            <div
                              className="absolute left-0 top-[6px] w-3.5 h-3.5 rounded-full border-2 z-10"
                              style={{
                                background: index === 0 ? "var(--foreground)" : "var(--background)",
                                borderColor: "var(--foreground)",
                              }}
                            />

                            {/* Content */}
                            <div className="space-y-3">
                              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                                <div>
                                  <h3
                                    className="font-semibold text-base leading-snug"
                                    style={{ color: "var(--foreground)" }}
                                  >
                                    {exp.position}
                                  </h3>
                                  <p
                                    className="text-sm font-medium mt-0.5"
                                    style={{ color: "var(--muted-foreground)" }}
                                  >
                                    {exp.company}
                                  </p>
                                </div>
                                <span
                                  className="text-xs font-mono shrink-0 mt-0.5"
                                  style={{ color: "var(--muted-foreground)" }}
                                >
                                  {exp.period}
                                </span>
                              </div>

                              {exp.skills && (
                                <div className="flex flex-wrap gap-1.5">
                                  {exp.skills.map((skill, si) => (
                                    <span
                                      key={si}
                                      className="text-[11px] px-2 py-0.5 rounded-sm font-medium"
                                      style={{
                                        background: "var(--muted)",
                                        color: "var(--muted-foreground)",
                                        letterSpacing: "0.01em",
                                      }}
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              )}

                              <ul className="space-y-1.5">
                                {exp.achievements.map((ach, ai) => (
                                  <li
                                    key={ai}
                                    className="flex gap-2.5 text-sm leading-relaxed"
                                    style={{ color: "var(--muted-foreground)" }}
                                  >
                                    <span
                                      className="mt-[6px] w-1 h-1 rounded-full shrink-0"
                                      style={{ background: "var(--muted-foreground)", minWidth: "4px" }}
                                    />
                                    {ach}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Education */}
                  <section>
                    <SectionLabel>Education</SectionLabel>
                    <div className="space-y-6">
                      {resume.education.map((edu, index) => (
                        <div
                          key={index}
                          className="pl-4"
                          style={{ borderLeft: "2px solid var(--border)" }}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                            <h3
                              className="font-semibold text-sm leading-snug"
                              style={{ color: "var(--foreground)" }}
                            >
                              {edu.degree}
                            </h3>
                            <span
                              className="text-xs font-mono shrink-0"
                              style={{ color: "var(--muted-foreground)" }}
                            >
                              {edu.period}
                            </span>
                          </div>
                          <p
                            className="text-sm mb-2"
                            style={{ color: "var(--muted-foreground)" }}
                          >
                            {edu.institution}
                          </p>
                          {edu.details && (
                            <ul className="space-y-1">
                              {edu.details.map((detail, di) => (
                                <li
                                  key={di}
                                  className="flex gap-2 text-xs"
                                  style={{ color: "var(--muted-foreground)" }}
                                >
                                  <span>—</span>
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Certifications */}
                  <section>
                    <SectionLabel>Certifications</SectionLabel>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {resume.certifications.map((cert, index) => (
                        <div
                          key={index}
                          className="flex items-start justify-between p-4 rounded-md"
                          style={{
                            border: "1px solid var(--border)",
                            background: "var(--muted)",
                          }}
                        >
                          <p
                            className="text-sm font-medium leading-snug pr-3"
                            style={{ color: "var(--foreground)" }}
                          >
                            {cert.name}
                          </p>
                          <span
                            className="text-xs font-mono font-bold shrink-0 mt-0.5 tabular-nums"
                            style={{ color: "var(--muted-foreground)" }}
                          >
                            {cert.year}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                {/* RIGHT — sidebar */}
                <div className="space-y-10">

                  {/* Skills */}
                  <section>
                    <SectionLabel>Skills</SectionLabel>
                    <div className="flex flex-wrap gap-2">
                      {resume.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="text-xs px-2.5 py-1 rounded-sm font-medium"
                          style={{
                            border: "1px solid var(--border)",
                            color: "var(--muted-foreground)",
                            background: "transparent",
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>

                  {/* Platforms */}
                  <section>
                    <SectionLabel>Platforms</SectionLabel>
                    <div className="space-y-4">
                      {resume.software.map((sw, index) => (
                        <ProgressBar key={index} name={sw.name} level={sw.level} />
                      ))}
                    </div>
                  </section>

                  {/* Languages */}
                  <section>
                    <SectionLabel>Languages</SectionLabel>
                    <div className="space-y-4">
                      {resume.languages.map((lang, index) => (
                        <ProgressBar key={index} name={lang.name} level={lang.level} />
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
