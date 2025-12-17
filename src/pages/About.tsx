
import { motion } from "framer-motion";
import ParticleBackground from "@/components/ParticleBackground";

const About = () => {
  return (
    <motion.div
      className="min-h-screen pt-20 pb-12 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <ParticleBackground intensity="low" color="#8b5cf6" />
      
      <div className="container mx-auto px-4 z-10 relative">
        <motion.div
          className="max-w-4xl mx-auto"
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
            <span className="text-neon-purple neon-text">About Me</span>
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <motion.div
              className="relative"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="relative w-80 h-80 mx-auto">
                <motion.div
                  className="w-full h-full rounded-2xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink p-1"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-full h-full bg-gray-800 rounded-2xl flex items-center justify-center text-6xl">
                    👨‍💻
                  </div>
                </motion.div>
                
                {/* Floating Elements */}
                <motion.div
                  className="absolute -top-4 -right-4 w-8 h-8 bg-neon-blue rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-4 -left-4 w-6 h-6 bg-neon-pink rounded-full"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              className="space-y-6"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.div
                className="glass-effect p-6 rounded-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-neon-blue mb-4">Background</h3>
                <p className="text-gray-300 leading-relaxed">
                  I'm a passionate full-stack developer with over 5 years of experience in creating 
                  digital experiences that combine functionality with aesthetic appeal. My journey 
                  began with a Computer Science degree, but my passion for innovation drives me forward.
                </p>
              </motion.div>

              <motion.div
                className="glass-effect p-6 rounded-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-neon-purple mb-4">Education</h3>
                <p className="text-gray-300 leading-relaxed">
                  Bachelor's in Computer Science from Tech University (2019)
                  <br />
                  Specialized in Software Engineering and AI
                  <br />
                  Continuous learner through online platforms and bootcamps
                </p>
              </motion.div>

              <motion.div
                className="glass-effect p-6 rounded-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-neon-green mb-4">Passion</h3>
                <p className="text-gray-300 leading-relaxed">
                  I love transforming complex problems into elegant solutions. Whether it's 
                  building responsive web applications, crafting mobile experiences, or 
                  experimenting with emerging technologies, I'm always excited to push boundaries.
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {[
              { number: "50+", label: "Projects Completed" },
              { number: "5+", label: "Years Experience" },
              { number: "20+", label: "Technologies" },
              { number: "100%", label: "Client Satisfaction" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center glass-effect p-6 rounded-xl"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="text-3xl md:text-4xl font-bold text-neon-blue mb-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;
