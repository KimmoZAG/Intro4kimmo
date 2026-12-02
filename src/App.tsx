import { useEffect, useRef, useState } from "react"
import { Github, House, Mail, Moon, Plus, Sun, X } from "lucide-react"
import { education, honors, profile, projects, publications, skills } from "./portfolio"
import type { Link, Project } from "./portfolio"
import "./App.css"

const navItems = [
  { id: "profile", label: "主页" },
  { id: "projects", label: "项目" },
  { id: "education", label: "教育" },
  { id: "research", label: "科研" },
  { id: "strengths", label: "能力" },
  { id: "contact", label: "联系" },
]

const filters = [
  { id: "all", label: "全部" },
  { id: "llm", label: "LLM 系统" },
  { id: "storage", label: "系统与存储" },
  { id: "vision", label: "视觉与机器人" },
]

function useActiveSection() {
  const [active, setActive] = useState("profile")

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
      .reverse()

    let frame = 0
    const update = () => {
      frame = 0
      const { innerHeight, scrollY } = window
      if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
        setActive("contact")
        return
      }
      const threshold = Math.max(144, Math.min(innerHeight * 0.31, 218))
      const current = sections.find((section) => section.getBoundingClientRect().top <= threshold)
      setActive(current?.id ?? "profile")
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return active
}

function ProjectLinks({ links, projectName }: { links: Link[]; projectName: string }) {
  return (
    <div className="project-links">
      {links.map(({ label, href }) => (
        <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={`${projectName} ${label}`}>{label}</a>
      ))}
    </div>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <article id={project.id} className="project-card">
      <p className="period">{project.period}</p>
      <h3>{project.name}</h3>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="project-context">{project.context}</p>
      <p className="project-summary">{project.summary}</p>
      <div className="project-card-footer">
        {project.links && <ProjectLinks links={project.links} projectName={project.name} />}
        <button
          className="project-card-trigger"
          type="button"
          aria-haspopup="dialog"
          aria-controls="project-dialog"
          aria-label={`查看 ${project.name} 详情`}
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true })
            onOpen(project)
          }}
        >
          <Plus size={16} aria-hidden="true" />查看详情
        </button>
      </div>
    </article>
  )
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (project && dialog && !dialog.open) dialog.showModal()
  }, [project])

  return (
    <dialog
      id="project-dialog"
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      aria-describedby="project-dialog-summary"
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      {project && (
        <div className="project-dialog-content">
          <div className="project-dialog-header">
            <div>
              <p className="period">{project.period}</p>
              <h2 id="project-dialog-title">{project.name}</h2>
            </div>
            <button
              className="project-dialog-close"
              type="button"
              aria-label="关闭项目详情"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <p className="project-subtitle">{project.subtitle}</p>
          <p className="project-context">{project.context}</p>
          <p className="project-summary" id="project-dialog-summary">{project.summary}</p>
          <ul className="project-dialog-details">
            {project.details.map((item) => <li key={item}>{item}</li>)}
          </ul>
          {project.links && <ProjectLinks links={project.links} projectName={project.name} />}
        </div>
      )}
    </dialog>
  )
}

function App() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"))
  const [filter, setFilter] = useState("all")
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const activeSection = useActiveSection()

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isDark ? "#101422" : "#f7f8fc")
    try {
      window.localStorage.setItem("theme", isDark ? "dark" : "light")
    } catch {
      // Theme toggling still works when browser storage is unavailable.
    }
  }, [isDark])

  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return

    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: "instant" })
    } else {
      // Give outdated project links a working destination.
      window.history.replaceState(window.history.state, "", "#projects")
      document.getElementById("projects")?.scrollIntoView({ behavior: "instant" })
    }
  }, [])

  const visibleProjects = filter === "all" ? projects : projects.filter((project) => project.group === filter)
  const themeLabel = isDark ? "切换到浅色主题" : "切换到深色主题"

  return (
    <>
      <a className="skip-link" href="#profile">跳到主要内容</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#profile">
            <span aria-hidden="true">KZ</span>
            <strong>{profile.englishName}</strong>
          </a>
          <nav className="main-nav" aria-label="主导航">
            {navItems.map(({ id, label }) => (
              <a key={id} href={"#" + id} aria-current={activeSection === id ? "location" : undefined}>{label}</a>
            ))}
          </nav>
          <button className="theme-toggle" type="button" onClick={() => setIsDark(!isDark)} aria-label={themeLabel} title={themeLabel}>
            {isDark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main className="wrap">
        <section id="profile" className="hero" aria-labelledby="profile-title" tabIndex={-1}>
          <div className="hero-copy">
            <p className="hero-education">华中科技大学 · 计算机硕士</p>
            <h1 id="profile-title">
              {profile.name}
              <span lang="en">{profile.englishName}</span>
            </h1>
            <p className="hero-summary">
              我研究智能体记忆和大模型推理系统，曾在腾讯参与数据基础设施研发。
            </p>
            <div className="actions">
              <a className="action action-primary" href="#projects">查看代表项目</a>
              <a className="action action-secondary" href="#contact">联系我</a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame">
              <img src={profile.photo} alt="张睿诚的个人照片" height="720" width="720" fetchPriority="high" decoding="async" />
            </div>
            <figcaption><span>CGCL</span> 金海-廖小飞系统组</figcaption>
          </figure>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">项目与实习</h2>
            <div className="filters" role="group" aria-label="筛选项目">
              {filters.map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
              ))}
            </div>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => <ProjectCard key={project.name} project={project} onOpen={setActiveProject} />)}
          </div>
        </section>

        <section id="education" className="section split-section" aria-labelledby="education-title">
          <h2 id="education-title">教育经历</h2>
          <div className="education-grid">
            {education.map(({ school, degree, lab, period, gpa }) => (
              <article className="education-card" key={school}>
                <p className="period">{period}</p>
                <h3>{school}</h3>
                <p>{degree}</p>
                <p>{lab}</p>
                <p className="gpa">GPA <strong>{gpa}</strong></p>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="section split-section" aria-labelledby="research-title">
          <h2 id="research-title">研究成果</h2>
          <ul className="publications">
            {publications.map(({ venue, title, credit, href, extra }) => (
              <li key={title}>
                <p className="publication-venue">{venue}</p>
                <div>
                  <h3>{href ? <a href={href} target="_blank" rel="noreferrer">{title}</a> : title}</h3>
                  <p className="publication-credit">
                    {credit}
                    {extra && <a href={extra.href} target="_blank" rel="noreferrer">{extra.label}</a>}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="strengths" className="section split-section" aria-labelledby="skills-title">
          <h2 id="skills-title">专业能力</h2>
          <dl className="skills">
            {skills.map(({ area, tools }) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="honors" className="section split-section" aria-labelledby="honors-title">
          <h2 id="honors-title">在校荣誉</h2>
          <ul className="honors">
            {honors.map(({ year, name }) => (
              <li key={name}><time dateTime={year}>{year}</time><span>{name}</span></li>
            ))}
          </ul>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <h2 id="contact-title">联系我</h2>
          <div className="actions">
            <a className="action action-primary" href={"mailto:" + profile.email}>
              <Mail size={18} aria-hidden="true" />{profile.email}
            </a>
            <a className="action action-secondary" href={profile.github} target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" />GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <p>© {new Date().getFullYear()} {profile.englishName}</p>
        <a href={profile.repository} target="_blank" rel="noreferrer">本站源码</a>
      </footer>
      {activeSection !== "profile" && (
        <a className="home-return" href="#profile">
          <House size={18} aria-hidden="true" />返回首页
        </a>
      )}
      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  )
}

export default App
