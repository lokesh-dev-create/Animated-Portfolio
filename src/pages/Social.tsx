
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ParticleBackground from "@/components/ParticleBackground";

const Social = () => {
  const socialPlatforms = [
    {
      name: "LinkedIn",
      username: "@johndoe-dev",
      description: "Professional network and career updates",
      followers: "2.5K",
      posts: "150+",
      color: "blue-500",
      icon: "💼",
      url: "https://linkedin.com/in/johndoe-dev",
      gradient: "from-blue-600 to-blue-400"
    },
    {
      name: "Instagram",
      username: "@johndoe_codes",
      description: "Behind-the-scenes coding life and tech inspiration",
      followers: "1.8K",
      posts: "250+",
      color: "pink-500",
      icon: "📸",
      url: "https://instagram.com/johndoe_codes",
      gradient: "from-pink-600 to-purple-400"
    },
    {
      name: "GitHub",
      username: "@johndoe",
      description: "Open source contributions and personal projects",
      followers: "890",
      posts: "500+",
      color: "gray-300",
      icon: "🐙",
      url: "https://github.com/johndoe",
      gradient: "from-gray-700 to-gray-500"
    },
    {
      name: "YouTube",
      username: "@JohnDoeCode",
      description: "Coding tutorials and tech reviews",
      followers: "3.2K",
      posts: "45+",
      color: "red-500",
      icon: "🎥",
      url: "https://youtube.com/@JohnDoeCode",
      gradient: "from-red-600 to-red-400"
    },
    {
      name: "Twitter",
      username: "@johndoe_dev",
      description: "Tech thoughts, industry insights, and quick tips",
      followers: "4.1K",
      posts: "800+",
      color: "blue-400",
      icon: "🐦",
      url: "https://twitter.com/johndoe_dev",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      name: "Discord",
      username: "johndoe#1234",
      description: "Developer community engagement and live coding",
      followers: "1.2K",
      posts: "Daily",
      color: "indigo-500",
      icon: "🎮",
      url: "#",
      gradient: "from-indigo-600 to-purple-500"
    }
  ];

  return (
    <motion.div
      className="min-h-screen pt-16 sm:pt-20 pb-8 sm:pb-12 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <ParticleBackground intensity="high" color="#8b5cf6" />
      
      {/* Floating Background Elements - Hidden on mobile for performance */}
      <div className="hidden sm:block absolute top-20 left-4 sm:left-10 w-24 sm:w-32 h-24 sm:h-32 bg-neon-purple/20 rounded-full blur-2xl animate-float" />
      <div className="hidden sm:block absolute top-60 right-4 sm:right-20 w-32 sm:w-40 h-32 sm:h-40 bg-neon-pink/20 rounded-full blur-2xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="hidden sm:block absolute bottom-40 left-1/3 w-28 sm:w-36 h-28 sm:h-36 bg-neon-blue/20 rounded-full blur-2xl animate-float" style={{ animationDelay: "4s" }} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
        <motion.div
          className="max-w-7xl mx-auto"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-3 sm:mb-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="text-neon-purple neon-text">Social Media</span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg lg:text-xl text-gray-400 text-center mb-8 sm:mb-12 lg:mb-16 max-w-2xl mx-auto px-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Connect with me across different platforms to stay updated with my latest projects, insights, and tech adventures.
          </motion.p>

          {/* Social Platforms Grid - Responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {socialPlatforms.map((platform, index) => (
              <motion.div
                key={index}
                className="glass-effect rounded-xl sm:rounded-2xl p-4 sm:p-6 group cursor-pointer relative overflow-hidden"
                initial={{ 
                  y: 100, 
                  opacity: 0,
                  rotateX: 45
                }}
                animate={{ 
                  y: 0, 
                  opacity: 1,
                  rotateX: 0
                }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.4 + index * 0.15,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  rotateY: 2,
                  transition: { duration: 0.3 }
                }}
                style={{ transformStyle: "preserve-3d" }}
                onClick={() => window.open(platform.url, '_blank')}
              >
                {/* Platform Icon */}
                <motion.div
                  className="text-center mb-3 sm:mb-4"
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: [0, -5, 5, -2, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  <div className={`w-12 sm:w-14 lg:w-16 h-12 sm:h-14 lg:h-16 mx-auto rounded-xl sm:rounded-2xl bg-gradient-to-r ${platform.gradient} flex items-center justify-center text-xl sm:text-2xl mb-2 shadow-lg`}>
                    {platform.icon}
                  </div>
                </motion.div>

                {/* Platform Info */}
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.15 }}
                >
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2 group-hover:text-neon-purple transition-colors duration-300">
                    {platform.name}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm mb-1">{platform.username}</p>
                  <p className="text-gray-500 text-xs leading-relaxed mb-3 sm:mb-4 px-1">
                    {platform.description}
                  </p>
                </motion.div>

                {/* Stats */}
                <motion.div
                  className="flex justify-between mb-4 sm:mb-6"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.15 }}
                >
                  <div className="text-center">
                    <motion.div
                      className={`text-base sm:text-lg font-bold text-${platform.color} mb-1`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {platform.followers}
                    </motion.div>
                    <div className="text-xs text-gray-500">Followers</div>
                  </div>
                  <div className="text-center">
                    <motion.div
                      className={`text-base sm:text-lg font-bold text-${platform.color} mb-1`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {platform.posts}
                    </motion.div>
                    <div className="text-xs text-gray-500">Posts</div>
                  </div>
                </motion.div>

                {/* Follow Button */}
                <motion.div
                  className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                  initial={{ y: 20 }}
                  whileHover={{ y: 0 }}
                >
                  <Button className={`w-full bg-gradient-to-r ${platform.gradient} hover:shadow-lg hover:shadow-${platform.color}/25 text-white font-semibold transition-all duration-300 text-sm sm:text-base py-2 sm:py-3`}>
                    Follow & Connect
                  </Button>
                </motion.div>

                {/* Floating Icons */}
                <motion.div
                  className="absolute top-2 right-2 text-xs opacity-30"
                  animate={{ 
                    y: [0, -5, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                >
                  ✨
                </motion.div>

                {/* Hover Glow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br from-${platform.color}/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl sm:rounded-2xl pointer-events-none`}
                />

                {/* 3D Card Shadow */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${platform.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-xl sm:rounded-2xl blur-xl`}
                  style={{ 
                    transform: "translateZ(-10px) scale(1.1)",
                    zIndex: -1
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            className="text-center mt-12 sm:mt-16 glass-effect rounded-xl sm:rounded-2xl p-6 sm:p-8"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <motion.div
              className="text-3xl sm:text-4xl mb-3 sm:mb-4"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity 
              }}
            >
              🚀
            </motion.div>
            
            <motion.h2
              className="text-2xl sm:text-3xl font-bold text-neon-purple mb-3 sm:mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7 }}
            >
              Let's Connect & Collaborate!
            </motion.h2>
            
            <motion.p
              className="text-gray-400 mb-4 sm:mb-6 text-base sm:text-lg max-w-2xl mx-auto px-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.9 }}
            >
              Follow me on your favorite platforms to stay updated with my latest projects, 
              tutorials, and insights into the world of technology and development.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.1, type: "spring" }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-neon-purple to-neon-pink hover:from-neon-pink hover:to-neon-blue text-white px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold rounded-full shadow-lg hover:shadow-neon-purple/50 transition-all duration-300 w-full sm:w-auto">
                  📬 Follow All Platforms
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" className="border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-black px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold rounded-full transition-all duration-300 w-full sm:w-auto">
                  💬 Send Direct Message
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Social;
