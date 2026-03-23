import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Road-pothole-Detection-Using-Mask-R-CNN',
    description: 'This project uses Mask R-CNN to accurately detect and segment potholes on road surfaces using deep learning techniques. It helps improve road safety and maintenance by enabling efficient and automated identification of road damage.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800&h=500',
    techs: ['Python', 'Mask R-CNN', 'TensorFlow', 'NumPy', 'Matplotlib', 'OpenCV'],
    github: 'https://github.com/deepshiroya',
  },
  {
    title: 'Quiz-Web-App',
    description: 'An interactive quiz web app that allows users to test their knowledge through multiple-choice questions with instant feedback. It features a user-friendly interface and tracks scores to enhance learning and engagement',
    image: 'https://media.istockphoto.com/id/1448156065/photo/online-test-assessment-or-academic-exam-and-answer-multiple-choice-questions-on-computer.jpg?s=612x612&w=0&k=20&c=_v0TJ_Sie87P_XzAn5D-xHrmxZnYJshgctvFX9q7qug=',
    techs: ['HTML/css', 'JavaScript', 'Node.js', 'React.js', 'MongoDB'],
    github: 'https://github.com/deepshiroya',
    demo: 'https://clinquant-axolotl-83e5d8.netlify.app/',
  },
  {
    title: 'Portfolio Website',
    description: 'Passionate Frontend Developer with experience in creating responsive and user-friendly interfaces using modern technologies. Also skilled in integrating AI features like image generation and smart automation to enhance user experience.',
    image: 'https://www.pnbmetlife.com/content/dam/pnb-metlife/images/articles/wealth/portfolio-management-and-its-importance.jpg',
    techs: ['HTML/CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'AI APIs'],
    github: 'https://github.com/deepshiroya',
    demo: 'https://demo.com',
  },
  {
    title: 'AI Image Generator',
    description: 'Designed and developed an AI Image Generator web application that enables users to generate high-quality images using text prompts and perform AI-based image editing.',
    image: 'https://sendfame.com/cdn-cgi/image/format=webp,width=2048/https%3A%2F%2Freplicate.delivery%2Fxezq%2FlQg1c8N2fNwiBqthkmu41fMTl9VsQQSh8Hxw8bWvYAGJSr3TA%2Fout-0.webp',
    techs: ['CSS', 'Nest.JS', 'Typescript', 'OpenAI API'],
    github: 'https://github.com/deepshiroya',
    demo: 'https://ai-image-ge.netlify.app/',
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative bg-background">
      {/* Abstract Background Element */}
      <div className="absolute top-1/4 left-0 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent skew-y-6 pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
            >
              Featured <span className="text-primary border-b-2 border-primary pb-1">Work</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted text-lg font-light leading-relaxed mt-4"
            >
              A collection of projects showcasing strong problem-solving using Data Structures, modern frontend development, and AI-driven solutions, built with a focus on performance and user experience.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-6 md:mt-0 hidden md:block"
          >
            <a href="https://github.com/deepshiroya" target="_blank" rel="noreferrer" className="inline-flex items-center text-primary-light hover:text-foreground transition-colors font-medium hover:underline underline-offset-4">
              View all on GitHub <ArrowUpRight size={18} className="ml-1" />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, type: 'spring', stiffness: 80 }}
              className="group relative flex flex-col h-full bg-surface/30 backdrop-blur-3xl border border-foreground/5 rounded-3xl overflow-hidden hover:border-primary/40 transition-all duration-700 hover:-translate-y-3 hover:shadow-[0_30px_60px_-15px_rgba(138,44,70,0.4)]"
            >
              {/* Image Container with Luxury Overlay */}
              <div className="relative h-72 overflow-hidden">
                <div className="absolute inset-0 bg-background/50 z-10 group-hover:bg-background/10 transition-colors duration-700 delay-100"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-20"></div>

                {/* Image scaling effect on hover */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                />

                {/* Floating links that slide up on hover */}
                <div className="absolute bottom-8 right-8 flex space-x-4 z-30 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 rounded-full bg-background/90 backdrop-blur-md border border-foreground/10 flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-110 shadow-xl"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 rounded-full bg-primary backdrop-blur-md border border-primary-light flex items-center justify-center text-white hover:bg-foreground hover:text-primary-light transition-all duration-300 hover:scale-110 shadow-[0_0_20px_rgba(138,44,70,0.6)]"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-10 flex flex-col flex-grow relative z-10 -mt-10 bg-gradient-to-b from-transparent to-background/80">
                <h3 className="text-3xl font-display font-bold text-foreground mb-4 group-hover:text-primary-light transition-colors duration-300 tracking-tight">
                  {project.title}
                </h3>

                <p className="text-muted text-lg leading-relaxed mb-10 flex-grow font-light">
                  {project.description}
                </p>

                {/* Technology Badges Matrix */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techs.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-4 py-2 text-xs font-semibold tracking-wide text-muted bg-foreground/5 border border-foreground/5 rounded-lg group-hover:border-primary/30 group-hover:text-foreground transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View All Link */}
        <div className="mt-12 text-center md:hidden">
          <a href="https://github.com/deepshiroya" target="_blank" rel="noreferrer" className="inline-flex items-center text-primary-light hover:text-foreground transition-colors font-medium">
            View all projects <ArrowUpRight size={18} className="ml-1" />
          </a>
        </div>
      </div>
    </section>
  );
};
