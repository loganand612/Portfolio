"use client"

import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code2, Briefcase, BookOpen } from "lucide-react"
import Link from "next/link"

export default function Portfolio() {
  const projects = [
    {
      title: "Fine-Tuning Falcon 7B Using RLAIF",
      description:
        "Fine-tuned the Falcon 7B LLM using Reinforcement Learning from AI Feedback to enhance alignment, response quality, and politeness. Implemented reward modeling and policy optimization with LoRA-based parameter-efficient fine-tuning.",
      tech: ["Transformers", "PyTorch", "TRL", "PEFT", "Hugging Face"],
      link: "#",
      icon: Code2,
    },
    {
      title: "Image Generation Using GANs",
      description:
        "Developed a Deep Convolutional GAN to synthesize realistic images from random noise. Optimized network stability through batch normalization and loss balancing, evaluated outputs using FID scores.",
      tech: ["TensorFlow", "Keras", "Python", "GANs"],
      link: "#",
      icon: Code2,
    },
  ]

  const skills = {
    "Programming & Tools": [
      "Python",
      "scikit-learn",
      "TensorFlow",
      "Pandas",
      "NumPy",
      "SQL",
      "Power BI",
      "Streamlit",
      "Git",
      "Django",
      "REST APIs",
    ],
    "Core Skills": [
      "Machine Learning",
      "Data Analysis",
      "Data Preprocessing",
      "Model Evaluation",
      "Visualization",
      "Problem Solving",
    ],
  }

  const experience = {
    title: "Machine Learning & AI Development Intern",
    company: "Resilience Business Grids LLP (RBG.AI)",
    period: "Nov 2024 - Jun 2025",
    description:
      "Contributed to AI-driven web applications integrating computer vision and deep learning with Django and React. Implemented and optimized CNN-based models for real-time image processing and object detection.",
    highlights: [
      "CNN Model Optimization",
      "REST API Development",
      "ML Pipeline Integration",
      "Cross-functional Collaboration",
    ],
  }

  return (
    <div className="min-h-screen bg-background text-foreground" suppressHydrationWarning>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-gradient-to-r from-[#0f1a2d]/95 via-[#0b1322]/90 to-[#0f1a2d]/95 backdrop-blur-xl border-b border-border/60 shadow-[0_18px_60px_-32px_rgba(0,0,0,0.8)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <Link href="#" className="text-lg sm:text-xl font-bold text-primary drop-shadow-[0_4px_14px_rgba(99,230,190,0.45)]">
            Loganand S
          </Link>
          <div className="hidden md:flex gap-2 text-sm font-semibold text-muted-foreground/80">
            {[{ href: "#about", label: "About" }, { href: "#projects", label: "Projects" }, { href: "#experience", label: "Experience" }, { href: "#contact", label: "Contact" }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative px-3 py-2 rounded-full transition-colors duration-200 group"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
                <span className="relative group-hover:text-primary smooth-transition">{item.label}</span>
              </a>
            ))}
          </div>
          <div className="md:hidden flex gap-1 text-xs font-semibold text-muted-foreground/80">
            {[{ href: "#about", label: "About" }, { href: "#projects", label: "Work" }, { href: "#contact", label: "Contact" }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-2 py-1 rounded-full hover:text-primary smooth-transition"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 lg:py-40">
        <div className="space-y-6 sm:space-y-8 max-w-4xl">
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              Aspiring <span className="gradient-text">ML Professional</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
              Data Science Intern | Deep Learning Enthusiast | AI-Driven Solutions
            </p>
          </div>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Skilled in Python, data wrangling, model building, and real-time data processing. Advancing expertise in
            predictive analytics, model optimization, and intelligent AI-driven applications. Pursuing an Integrated
            M.Sc. in Data Science at Amrita Vishwa Vidyapeetham.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-6">
            <a
              href="resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 smooth-transition"
            >
              Download Resume
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 smooth-transition"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24 border-t border-border/40">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 md:mb-12 flex items-center gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </div>
          About Me
        </h2>
        <div className="space-y-4 sm:space-y-6 text-muted-foreground leading-relaxed max-w-3xl text-base sm:text-lg">
          <p>
            I'm an aspiring Machine Learning professional currently pursuing an Integrated M.Sc. in Data Science at
            Amrita Vishwa Vidyapeetham, Coimbatore (CGPA: 7.65/10). My passion lies in building intelligent systems that
            solve real-world problems through advanced ML techniques and data-driven insights.
          </p>
          <p>
            Currently, I'm working as an ML & AI Development Intern at RBG.AI, where I contribute to AI-driven web
            applications integrating computer vision and deep learning. My expertise spans from implementing
            sophisticated CNN models for real-time image processing to optimizing LLMs with reinforcement learning.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24 border-t border-border/40">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 md:mb-12 flex items-center gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </div>
          Featured Projects
        </h2>
        <div className="grid gap-6">
          {projects.map((project, idx) => {
            const IconComponent = project.icon
            return (
              <div
                key={idx}
                className="group p-6 sm:p-8 rounded-xl bg-card border border-border/60 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 smooth-transition"
              >
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 smooth-transition"
                    >
                      View on GitHub
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24 border-t border-border/40">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 md:mb-12 flex items-center gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </div>
          Experience
        </h2>
        <div className="p-6 sm:p-8 rounded-xl bg-card border border-border/60">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
            <h3 className="text-lg sm:text-xl font-bold">{experience.title}</h3>
            <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">{experience.period}</span>
          </div>
          <p className="text-sm sm:text-base text-primary font-semibold mb-3 sm:mb-4">{experience.company}</p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">{experience.description}</p>
          <div className="flex flex-wrap gap-2">
            {experience.highlights.map((h, i) => (
              <span key={i} className="px-3 py-1 bg-secondary text-foreground text-sm rounded-full">
                {h}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-4xl mx-auto px-6 py-16 border-t border-border">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-bold text-lg mb-4 text-primary">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground smooth-transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24 border-t border-border/40">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 md:mb-12">Get in Touch</h2>
        <div className="space-y-4 text-base sm:text-lg text-muted-foreground">
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-primary" />
            <p>+91 8870760317</p>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-primary" />
            <a href="mailto:loganand6122003@gmail.com" className="text-primary hover:underline">
              loganand6122003@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary" />
            <p>Coimbatore, India</p>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex gap-4 mt-8">
          <a
            href="https://github.com/loganand612"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground smooth-transition"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/loganand-s-779834249/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground smooth-transition"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-16 sm:mt-20 md:mt-24 py-8 sm:py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground text-xs sm:text-sm">
          <p>© 2025 Loganand S — ML & Data Science Portfolio</p>
        </div>
      </footer>
    </div>
  )
}
