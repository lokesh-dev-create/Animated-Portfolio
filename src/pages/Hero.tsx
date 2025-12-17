
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ParticleBackground from "@/components/ParticleBackground";
import FloatingCube from "@/components/FloatingCube";

const Hero = () => {
  return (
    <motion.div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <ParticleBackground intensity="medium" color="#00f0ff" />
      
      {/* Gradient Blurs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-neon-blue/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-pink/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          className="text-center lg:text-left space-y-6 md:space-y-8"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className="text-white block sm:inline">Hi, I'm </span>
            <motion.span
              className="text-neon-blue neon-text block sm:inline break-words"
              animate={{ textShadow: ["0 0 10px #00f0ff", "0 0 30px #00f0ff", "0 0 10px #00f0ff"] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              John Doe
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Full-Stack Developer & Creative Technologist
            <br />
            <span className="text-neon-purple">Building the future, one line at a time</span>
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/projects">
                <Button className="bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink text-white px-6 md:px-8 py-3 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-neon-blue/50 transition-all duration-300 w-full sm:w-auto">
                  View Projects
                </Button>
              </Link>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/contact">
                <Button variant="outline" className="border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-black px-6 md:px-8 py-3 text-base md:text-lg font-semibold rounded-full transition-all duration-300 w-full sm:w-auto">
                  Contact Me
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Content - 3D Cube */}
        <motion.div
          className="h-80 md:h-96 lg:h-[500px] relative"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <FloatingCube />
          
          {/* Floating Icons */}
          <motion.div
            className="absolute top-6 md:top-10 right-6 md:right-10 w-12 md:w-16 h-12 md:h-16 bg-gradient-to-r from-neon-purple to-neon-pink rounded-lg flex items-center justify-center text-xl md:text-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ⚡
          </motion.div>
          
          <motion.div
            className="absolute bottom-6 md:bottom-10 left-6 md:left-10 w-10 md:w-12 h-10 md:h-12 bg-gradient-to-r from-neon-blue to-neon-green rounded-full flex items-center justify-center text-lg md:text-xl"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          >
            🚀
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-5 md:w-6 h-8 md:h-10 border-2 border-neon-blue rounded-full flex justify-center">
          <motion.div
            className="w-1 h-2 md:h-3 bg-neon-blue rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Hero;
