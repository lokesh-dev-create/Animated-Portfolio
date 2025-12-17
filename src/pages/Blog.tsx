
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ParticleBackground from "@/components/ParticleBackground";

const Blog = () => {
  const articles = [
    {
      title: "Building Scalable React Applications",
      excerpt: "Learn the best practices for creating maintainable and performant React applications that can grow with your business needs.",
      date: "2024-01-15",
      readTime: "8 min read",
      image: "📚",
      url: "#",
      tags: ["React", "Architecture", "Performance"]
    },
    {
      title: "The Future of Web Development",
      excerpt: "Exploring emerging technologies and trends that will shape the future of web development in the next decade.",
      date: "2024-01-10",
      readTime: "12 min read",
      image: "🚀",
      url: "#",
      tags: ["Web Dev", "Future", "Technology"]
    },
    {
      title: "Mastering CSS Grid and Flexbox",
      excerpt: "A comprehensive guide to modern CSS layout techniques that every frontend developer should master.",
      date: "2024-01-05",
      readTime: "15 min read",
      image: "🎨",
      url: "#",
      tags: ["CSS", "Layout", "Design"]
    },
    {
      title: "Node.js Performance Optimization",
      excerpt: "Practical tips and techniques to optimize your Node.js applications for better performance and scalability.",
      date: "2023-12-28",
      readTime: "10 min read",
      image: "⚡",
      url: "#",
      tags: ["Node.js", "Performance", "Backend"]
    },
    {
      title: "Introduction to Three.js",
      excerpt: "Getting started with 3D graphics on the web using Three.js - from basic concepts to interactive experiences.",
      date: "2023-12-20",
      readTime: "20 min read",
      image: "🎯",
      url: "#",
      tags: ["Three.js", "3D", "WebGL"]
    },
    {
      title: "State Management in Modern React",
      excerpt: "Comparing different state management solutions and choosing the right one for your React application.",
      date: "2023-12-15",
      readTime: "14 min read",
      image: "🔄",
      url: "#",
      tags: ["React", "State", "Redux"]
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
      <ParticleBackground intensity="low" color="#00f0ff" />
      
      <div className="container mx-auto px-4 z-10 relative">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-bold text-center mb-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="text-neon-blue neon-text">Featured Articles</span>
          </motion.h1>

          <motion.p
            className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Insights, tutorials, and thoughts on modern web development, programming, and technology.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.article
                key={index}
                className="glass-effect rounded-2xl p-6 group cursor-pointer overflow-hidden relative"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                onClick={() => window.open(article.url, '_blank')}
              >
                {/* Article Image/Icon */}
                <motion.div
                  className="text-6xl mb-4 text-center"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  {article.image}
                </motion.div>

                {/* Article Title */}
                <motion.h3
                  className="text-xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors duration-300 line-clamp-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  {article.title}
                </motion.h3>

                {/* Article Excerpt */}
                <motion.p
                  className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  {article.excerpt}
                </motion.p>

                {/* Meta Information */}
                <motion.div
                  className="flex justify-between items-center text-xs text-gray-500 mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <span>{new Date(article.date).toLocaleDateString()}</span>
                  <span>{article.readTime}</span>
                </motion.div>

                {/* Tags */}
                <motion.div
                  className="flex flex-wrap gap-2 mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                >
                  {article.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-gradient-to-r from-gray-700 to-gray-600 rounded-md text-xs text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>

                {/* Read More Button */}
                <motion.div
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ y: 20 }}
                  whileHover={{ y: 0 }}
                >
                  <Button
                    size="sm"
                    className="w-full bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink text-white"
                  >
                    Read Article →
                  </Button>
                </motion.div>

                {/* Parallax Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{
                    transform: "translateZ(-1px) scale(1.1)"
                  }}
                />

                {/* Hover Glow Effect */}
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm"
                  style={{ zIndex: -1 }}
                />
              </motion.article>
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
              Want to read more? Visit my full blog for the latest articles and tutorials.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.4 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink text-white px-8 py-3 text-lg font-semibold rounded-full">
                  📖 Visit Full Blog
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" className="border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-black px-8 py-3 text-lg font-semibold rounded-full">
                  📬 Subscribe to Newsletter
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Blog;
