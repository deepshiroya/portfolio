import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Download, MapPin } from 'lucide-react';

const educationList = [
  {
    id: 1,
    degree: 'B.Tech (Computer Science & Design)',
    institution: 'A.D. Patel Institute of Technology',
    date: '2023 - 2027',
    location: 'Anand, Gujarat, India',
    description: 'Pursuing B.Tech in Computer Science & Design with focus on Data Structures, Frontend Development, and Artificial Intelligence.',
    icon: <GraduationCap className="w-5 h-5 text-foreground" />
  },
  {
    id: 2,
    degree: 'HSC',
    institution: 'Oxford School of Science',
    date: '2023',
    location: 'Amreli, Gujarat, India',
    description: 'Completed Higher Secondary Certificate (HSC) with 67.84%, focusing on core subjects and building a strong academic foundation along with analytical and problem-solving skills.',
    icon: <BookOpen className="w-5 h-5 text-foreground" />
  }
];

export const Education = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-background">
      {/* Background decorations */}
      <div className="absolute top-1/2 right-0 w-1/3 h-[500px] bg-secondary-gold/5 blur-[120px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            Academic <span className="text-primary border-b-2 border-primary pb-1">Background</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted text-lg font-light max-w-2xl mx-auto mt-4"
          >
            My formal education and specialized certifications that built my foundation in software engineering.
          </motion.p>
        </div>

        <div className="space-y-8">
          {educationList.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card group flex flex-col md:flex-row gap-6 p-8 bg-surface/40 hover:bg-surface/60 border border-foreground/5 hover:border-primary/40 rounded-3xl transition-all duration-500 overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-foreground/5 border border-foreground/10 flex items-center justify-center text-primary shadow-inner group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-500">
                  {item.icon}
                </div>
              </div>

              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary-light transition-colors duration-300">
                    {item.degree}
                  </h3>
                  <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider bg-foreground/5 text-muted border border-foreground/10 group-hover:border-primary/30 group-hover:text-foreground transition-all duration-300 whitespace-nowrap">
                    {item.date}
                  </span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3 mb-4 mt-1">
                  <h4 className="text-lg font-medium text-secondary-gold">
                    {item.institution}
                  </h4>
                  {item.location && (
                    <>
                      <span className="hidden md:block text-foreground/20">•</span>
                      <span className="text-sm tracking-wide font-light text-muted flex items-center">
                        <MapPin className="w-4 h-4 mr-1.5 opacity-70" />
                        {item.location}
                      </span>
                    </>
                  )}
                </div>

                <p className="text-muted leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Download CV Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <a
            href="/cv.pdf"
            download="Deep_Shiroya_CV.pdf"
            className="group relative inline-flex items-center space-x-3 bg-surface/50 backdrop-blur-md border border-foreground/10 hover:border-primary/50 text-foreground px-8 py-4 rounded-full font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(138,44,70,0.3)] hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10 tracking-wide text-lg">Download CV</span>
            <Download className="relative z-10 w-5 h-5 text-primary-light group-hover:text-foreground transition-colors" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
