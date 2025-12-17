
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ParticleBackground from "@/components/ParticleBackground";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and Stripe integration",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "🛒",
      demo: "#",
      github: "#"
    },
    {
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates",
      tech: ["Next.js", "Socket.io", "PostgreSQL", "Prisma"],
      image: "📋",
      demo: "#",
      github: "#"
    },
    {
      title: "Weather Dashboard",
      description: "Beautiful weather application with data visualization",
      tech: ["React", "D3.js", "OpenWeather API", "Tailwind"],
      image: "🌤️",
      demo: "#",
      github: "#"
    },
    {
      title: "Chat Application",
      description: "Real-time messaging app with file sharing capabilities",
      tech: ["React", "Express", "Socket.io", "AWS S3"],
      image: "💬",
      demo: "#",
      github: "#"
    },
    {
      title: "Portfolio Website",
      description: "Responsive portfolio with 3D animations and dark theme",
      tech: ["React", "Three.js", "Framer Motion", "Tailwind"],
      image: "🎨",
      demo: "#",
      github: "#"
    },
    {
      title: "Cryptocurrency Tracker",
      description: "Real-time crypto price tracking with interactive charts",
      tech: ["Vue.js", "Chart.js", "CoinGecko API", "Vuex"],
      image: "₿",
      demo: "#",
      github: "#"
    }
  ];

  return (
    <motion.div
      className="min-h-screen pt-20 pb-12 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <ParticleBackground intensity="medium" color="#10b981" />
      
      {/* Background Blobs */}
      <div className="absolute top-40 left-10 w-64 h-64 bg-neon-green/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-40 right-10 w-80 h-80 bg-neon-blue/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      
      <div className="container mx-auto px-4 z-10 relative">
        <motion.div
          className="max-w-7xl mx-auto"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-bold text-center mb-16"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="text-neon-green neon-text">My Projects</span>
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="glass-effect rounded-2xl p-6 group cursor-pointer"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  z: 50,
                  transition: { duration: 0.3 }
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Project Icon */}
                <motion.div
                  className="text-6xl mb-4 text-center"
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  {project.image}
                </motion.div>

                {/* Project Title */}
                <motion.h3
                  className="text-xl font-bold text-white mb-3 group-hover:text-neon-green transition-colors duration-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  {project.title}
                </motion.h3>

                {/* Description */}
                <motion.p
                  className="text-gray-400 text-sm mb-4 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  {project.description}
                </motion.p>

                {/* Tech Stack */}
                <motion.div
                  className="flex flex-wrap gap-2 mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  {project.tech.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      className="px-2 py-1 bg-gradient-to-r from-gray-700 to-gray-600 rounded-md text-xs text-gray-300"
                      whileHover={{ scale: 1.1, backgroundColor: "rgba(16, 185, 129, 0.2)" }}
                      transition={{ duration: 0.2 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  className="flex gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                >
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink text-white"
                      onClick={() => window.open(project.demo, '_blank')}
                    >
                      🚀 Demo
                    </Button>
                  </motion.div>
                  
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-neon-green text-neon-green hover:bg-neon-green hover:text-black"
                      onClick={() => window.open(project.github, '_blank')}
                    >
                      📂 Code
                    </Button>
                  </motion.div>
                </motion.div>

                {/* Hover Glow Effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: "linear-gradient(45deg, rgba(16, 185, 129, 0.1), rgba(0, 240, 255, 0.1))",
                    filter: "blur(1px)"
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            className="text-center mt-16"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <motion.p
              className="text-gray-400 mb-6 text-lg"
              whileHover={{ scale: 1.05 }}
            >
              Interested in collaborating? Let's build something amazing together!
            </motion.p>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-gradient-to-r from-neon-green to-neon-blue hover:from-neon-blue hover:to-neon-purple text-white px-8 py-3 text-lg font-semibold rounded-full">
                Start a Project
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Projects;
