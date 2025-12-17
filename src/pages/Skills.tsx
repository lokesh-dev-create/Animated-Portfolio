
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import ParticleBackground from "@/components/ParticleBackground";

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend",
      color: "neon-blue",
      skills: [
        { name: "React/Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Tailwind CSS", level: 85 },
        { name: "Three.js", level: 80 },
        { name: "Framer Motion", level: 85 }
      ]
    },
    {
      category: "Backend",
      color: "neon-purple",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Python", level: 85 },
        { name: "Express.js", level: 88 },
        { name: "GraphQL", level: 75 },
        { name: "REST APIs", level: 92 }
      ]
    },
    {
      category: "Database",
      color: "neon-green",
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "PostgreSQL", level: 80 },
        { name: "Redis", level: 70 },
        { name: "Prisma", level: 75 },
        { name: "Firebase", level: 82 }
      ]
    },
    {
      category: "DevOps & Tools",
      color: "neon-pink",
      skills: [
        { name: "AWS", level: 78 },
        { name: "Docker", level: 75 },
        { name: "Git", level: 95 },
        { name: "CI/CD", level: 72 },
        { name: "Linux", level: 80 }
      ]
    }
  ];

  const SkillBar = ({ skill, index, categoryColor }: { skill: any, index: number, categoryColor: string }) => (
    <motion.div
      className="mb-4"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="flex justify-between mb-2">
        <span className="text-white font-medium">{skill.name}</span>
        <span className={`text-${categoryColor} font-bold`}>{skill.level}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r from-${categoryColor} to-${categoryColor}/60 rounded-full relative`}
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 1.5, delay: 0.5 + index * 0.1, ease: "easeOut" }}
        >
          <motion.div
            className="absolute inset-0 bg-white/20 rounded-full"
            animate={{ x: ["0%", "100%", "0%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <motion.div
      className="min-h-screen pt-20 pb-12 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <ParticleBackground intensity="medium" color="#8b5cf6" />
      
      <div className="container mx-auto px-4 z-10 relative">
        <motion.div
          className="max-w-6xl mx-auto"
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
            <span className="text-neon-purple neon-text">Skills & Expertise</span>
          </motion.h1>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="glass-effect rounded-2xl p-6"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 + categoryIndex * 0.2 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <motion.h3
                  className={`text-2xl font-bold text-${category.color} mb-6 text-center`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + categoryIndex * 0.2 }}
                >
                  {category.category}
                </motion.h3>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skillIndex}
                      skill={skill}
                      index={skillIndex}
                      categoryColor={category.color}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* 3D Tech Icons Section */}
          <motion.div
            className="text-center mb-12"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <h2 className="text-3xl font-bold text-white mb-8">Technologies I Love</h2>
            
            <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
              {[
                { icon: "⚛️", name: "React" },
                { icon: "🟢", name: "Node.js" },
                { icon: "🐍", name: "Python" },
                { icon: "🗄️", name: "MongoDB" },
                { icon: "☁️", name: "AWS" },
                { icon: "🐳", name: "Docker" }
              ].map((tech, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center group cursor-pointer"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.2, 
                    y: -10,
                    transition: { duration: 0.3 }
                  }}
                >
                  <motion.div
                    className="text-4xl md:text-6xl mb-2 filter drop-shadow-lg"
                    animate={{ 
                      rotateY: [0, 360],
                      filter: [
                        "drop-shadow(0 0 0px rgba(0,240,255,0))",
                        "drop-shadow(0 0 20px rgba(0,240,255,0.5))",
                        "drop-shadow(0 0 0px rgba(0,240,255,0))"
                      ]
                    }}
                    transition={{ 
                      rotateY: { duration: 4, repeat: Infinity, ease: "linear" },
                      filter: { duration: 2, repeat: Infinity }
                    }}
                  >
                    {tech.icon}
                  </motion.div>
                  <motion.span
                    className="text-sm text-gray-400 group-hover:text-neon-blue transition-colors duration-300"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6 + index * 0.1 }}
                  >
                    {tech.name}
                  </motion.span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            className="glass-effect rounded-2xl p-8"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            <h3 className="text-2xl font-bold text-neon-green mb-6 text-center">Achievements & Certifications</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "AWS Certified", icon: "🏆", description: "Cloud Solutions Architect" },
                { title: "Google Analytics", icon: "📊", description: "Certified Professional" },
                { title: "React Expert", icon: "⚛️", description: "Advanced Certification" }
              ].map((achievement, index) => (
                <motion.div
                  key={index}
                  className="text-center p-4 rounded-xl bg-gradient-to-b from-gray-800 to-gray-900"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 2.0 + index * 0.2 }}
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(16, 185, 129, 0.3)" }}
                >
                  <div className="text-3xl mb-2">{achievement.icon}</div>
                  <h4 className="font-bold text-white mb-1">{achievement.title}</h4>
                  <p className="text-sm text-gray-400">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Skills;
