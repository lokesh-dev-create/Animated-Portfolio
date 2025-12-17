
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ParticleBackground from "@/components/ParticleBackground";

const Resume = () => {
  const handleDownload = () => {
    // Create a sample resume download (in real implementation, this would be a real PDF)
    const link = document.createElement('a');
    link.href = '#'; // Replace with actual resume PDF URL
    link.download = 'John_Doe_Resume.pdf';
    link.click();
  };

  return (
    <motion.div
      className="min-h-screen pt-20 pb-12 relative overflow-hidden"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.8 }}
    >
      <ParticleBackground intensity="low" color="#f472b6" />
      
      <div className="container mx-auto px-4 z-10 relative">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-bold text-center mb-12"
            initial={{ rotate: -5, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="text-neon-pink neon-text">Resume</span>
          </motion.h1>

          {/* Download Button */}
          <motion.div
            className="text-center mb-12"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={handleDownload}
                className="bg-gradient-to-r from-neon-pink to-neon-purple hover:from-neon-purple hover:to-neon-blue text-white px-12 py-4 text-xl font-bold rounded-full shadow-lg hover:shadow-neon-pink/50 transition-all duration-300"
              >
                📄 Download Resume
              </Button>
            </motion.div>
          </motion.div>

          {/* Resume Preview */}
          <motion.div
            className="glass-effect rounded-2xl p-8 space-y-8"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {/* Header */}
            <motion.div
              className="text-center border-b border-gray-700 pb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-neon-blue mb-2">John Doe</h2>
              <p className="text-xl text-gray-300">Full-Stack Developer</p>
              <p className="text-gray-400">john.doe@email.com | +1 (555) 123-4567 | Portfolio.com</p>
            </motion.div>

            {/* Experience */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.0 }}
            >
              <h3 className="text-2xl font-bold text-neon-purple mb-4">Experience</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "Senior Full-Stack Developer",
                    company: "Tech Corp",
                    duration: "2022 - Present",
                    description: "Led development of scalable web applications using React, Node.js, and AWS"
                  },
                  {
                    title: "Frontend Developer",
                    company: "StartupXYZ",
                    duration: "2020 - 2022",
                    description: "Built responsive interfaces and improved user experience by 40%"
                  },
                  {
                    title: "Junior Developer",
                    company: "Code Academy",
                    duration: "2019 - 2020",
                    description: "Developed internal tools and contributed to open-source projects"
                  }
                ].map((job, index) => (
                  <motion.div
                    key={index}
                    className="border-l-4 border-neon-blue pl-4"
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1.2 + index * 0.2 }}
                  >
                    <h4 className="text-lg font-semibold text-white">{job.title}</h4>
                    <p className="text-neon-blue">{job.company} | {job.duration}</p>
                    <p className="text-gray-400 text-sm mt-1">{job.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.4 }}
            >
              <h3 className="text-2xl font-bold text-neon-green mb-4">Technical Skills</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "React/Next.js", "Node.js", "TypeScript", "Python", "AWS", "Docker",
                  "MongoDB", "PostgreSQL", "GraphQL", "REST APIs", "Git", "Agile"
                ].map((skill, index) => (
                  <motion.div
                    key={index}
                    className="bg-gradient-to-r from-gray-800 to-gray-700 px-3 py-2 rounded-lg text-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16, 185, 129, 0.3)" }}
                  >
                    <span className="text-sm text-gray-300">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.8 }}
            >
              <h3 className="text-2xl font-bold text-neon-pink mb-4">Education</h3>
              <div className="border-l-4 border-neon-pink pl-4">
                <h4 className="text-lg font-semibold text-white">Bachelor of Science in Computer Science</h4>
                <p className="text-neon-pink">Tech University | 2015 - 2019</p>
                <p className="text-gray-400 text-sm mt-1">Graduated Magna Cum Laude, GPA: 3.8/4.0</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Resume;
