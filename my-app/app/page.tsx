import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-6 py-24 max-w-4xl">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold text-balance">
              Hi, I'm <span className="text-primary">Loganand S</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Machine Learning Engineer & Data Science Enthusiast
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Aspiring Machine Learning professional skilled in Python, data wrangling, and model building. Passionate
              about advancing expertise in predictive analytics, model optimization, and real-time data processing.
            </p>
            <div className="flex gap-4 pt-4">
              <a
                href="mailto:loganand6122003@gmail.com"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Contact Me
              </a>
              <a
                href="tel:+918870760317"
                className="px-6 py-3 border border-border rounded-lg hover:border-primary transition-colors"
              >
                +91 8870760317
              </a>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24">
          <h2 className="text-3xl font-bold mb-12">Experience</h2>
          <div className="space-y-8">
            <div className="border-l-2 border-primary pl-6">
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Machine Learning and AI Development Intern</h3>
                <p className="text-primary font-medium">Resilience Business Grids LLP (RBG.AI)</p>
                <p className="text-sm text-muted-foreground">November 2024 – June 2025</p>
                <ul className="mt-4 space-y-2 text-muted-foreground list-disc list-inside">
                  <li>
                    Contributed to end-to-end development of AI-driven web applications integrating computer vision and
                    deep learning modules with Django and React frameworks
                  </li>
                  <li>
                    Implemented and optimized CNN-based models for real-time image processing and object detection
                  </li>
                  <li>
                    Assisted in building REST APIs and connecting backend ML pipelines to interactive front-end
                    dashboards
                  </li>
                  <li>
                    Collaborated with cross-functional teams to ensure project delivery met functional and performance
                    objectives
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24">
          <h2 className="text-3xl font-bold mb-12">Projects</h2>
          <div className="space-y-12">
            <div className="group">
              <div className="space-y-3">
                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                  Fine-Tuning Falcon 7B Using RLAIF
                </h3>
                <p className="text-muted-foreground">
                  Fine-tuned the Falcon 7B large language model using Reinforcement Learning from AI Feedback (RLAIF) to
                  enhance alignment, response quality, and politeness. Implemented parameter-efficient fine-tuning
                  (LoRA) for efficient adaptation on limited GPU resources.
                </p>
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs px-3 py-1 bg-secondary rounded-full">Hugging Face Transformers</span>
                  <span className="text-xs px-3 py-1 bg-secondary rounded-full">PyTorch</span>
                  <span className="text-xs px-3 py-1 bg-secondary rounded-full">TRL</span>
                  <span className="text-xs px-3 py-1 bg-secondary rounded-full">PEFT</span>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="space-y-3">
                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                  Image Generation Using GANs
                </h3>
                <p className="text-muted-foreground">
                  Developed a Generative Adversarial Network (GAN) to synthesize realistic images from random noise.
                  Implemented and trained a Deep Convolutional GAN (DCGAN) architecture for stable image generation and
                  optimized models through balanced loss tuning.
                </p>
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs px-3 py-1 bg-secondary rounded-full">TensorFlow</span>
                  <span className="text-xs px-3 py-1 bg-secondary rounded-full">Keras</span>
                  <span className="text-xs px-3 py-1 bg-secondary rounded-full">Python</span>
                  <span className="text-xs px-3 py-1 bg-secondary rounded-full">DCGAN</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24">
          <h2 className="text-3xl font-bold mb-12">Skills</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-muted-foreground">Tools & Technologies</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Python
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  TensorFlow
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  scikit-learn
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Django
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  SQL
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Power BI
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Streamlit
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Git
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Pandas
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  NumPy
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  REST APIs
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-muted-foreground">Core Competencies</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Machine Learning
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Data Analysis
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Data Preprocessing
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Model Evaluation
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Visualization
                </div>
                <div className="p-4 border border-border rounded-lg text-center hover:border-primary transition-colors">
                  Problem Solving
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-24">
          <h2 className="text-3xl font-bold mb-12">Education</h2>
          <div className="border-l-2 border-primary pl-6">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">M.Sc. Data Science (Integrated)</h3>
              <p className="text-primary font-medium">Amrita Vishwa Vidyapeetham, Coimbatore</p>
              <p className="text-sm text-muted-foreground">2022 – Present</p>
              <p className="text-muted-foreground mt-2">CGPA: 7.65/10</p>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="py-24">
          <h2 className="text-3xl font-bold mb-12">Achievements & Certifications</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 border border-border rounded-lg hover:border-primary transition-colors">
              <h3 className="font-semibold mb-2">Third Place at Code-o-Clock 2025 Hackathon</h3>
              <p className="text-sm text-muted-foreground">CIT Coimbatore</p>
            </div>
            <div className="p-6 border border-border rounded-lg hover:border-primary transition-colors">
              <h3 className="font-semibold mb-2">Runner of Trialathon</h3>
              <p className="text-sm text-muted-foreground">PSG College of Technology</p>
            </div>
            <div className="p-6 border border-border rounded-lg hover:border-primary transition-colors">
              <h3 className="font-semibold mb-2">Supervised Machine Learning</h3>
              <p className="text-sm text-muted-foreground">Certified by Scaler</p>
            </div>
            <div className="p-6 border border-border rounded-lg hover:border-primary transition-colors">
              <h3 className="font-semibold mb-2">Getting Started with Azure Cloud</h3>
              <p className="text-sm text-muted-foreground">Certified by Udemy</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24">
          <h2 className="text-3xl font-bold mb-12">Get in Touch</h2>
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground">
              Feel free to reach out for collaborations, internship opportunities, or just a friendly chat about Machine
              Learning and Data Science.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="mailto:loganand6122003@gmail.com"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Email Me
              </a>
              <a
                href="https://github.com/loganand"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-border rounded-lg hover:border-primary transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/loganand"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-border rounded-lg hover:border-primary transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
