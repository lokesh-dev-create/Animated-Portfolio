
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ParticleBackground from "@/components/ParticleBackground";

const Profiles = () => {
  const profiles = [
    {
      platform: "GitHub",
      username: "@johndoe",
      description: "50+ repositories, 1000+ contributions",
      stats: { repos: 52, stars: 234, followers: 145 },
      color: "neon-green",
      icon: "🐙",
      url: "https://github.com/johndoe"
    },
    {
      platform: "LeetCode",
      username: "@johndoe_dev",
      description: "500+ problems solved, Contest Rating: 1850",
      stats: { solved: 512, contest: 1850, ranking: "Top 5%" },
      color: "neon-blue",
      icon: "💻",
      url: "https://leetcode.com/johndoe_dev"
    },
    {
      platform: "HackerRank",
      username: "@john_doe",
      description: "5-star in Python, 4-star in JavaScript",
      stats: { python: "5⭐", javascript: "4⭐", sql: "3⭐" },
      color: "neon-purple",
      icon: "🏆",
      url: "https://hackerrank.com/john_doe"
    },
    {
      platform: "Codeforces",
      username: "@johndoe_cf",
      description: "Expert level, Max Rating: 1750",
      stats: { rating: 1750, rank: "Expert", contests: 45 },
      color: "neon-pink",
      icon: "⚔️",
      url: "https://codeforces.com/profile/johndoe_cf"
    }
  ];

  const githubStats = {
    totalRepos: 52,
    totalStars: 234,
    totalCommits: 1247,
    languages: [
      { name: "JavaScript", percentage: 45, color: "#f7df1e" },
      { name: "TypeScript", percentage: 30, color: "#3178c6" },
      { name: "Python", percentage: 15, color: "#3776ab" },
      { name: "CSS", percentage: 10, color: "#1572b6" }
    ]
  };

  return (
    <motion.div
      className="min-h-screen pt-20 pb-12 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <ParticleBackground intensity="medium" color="#10b981" />
      
      <div className="container mx-auto px-4 z-10 relative">
        <motion.div
          className="max-w-7xl mx-auto"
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
            <span className="text-neon-green neon-text">Coding Profiles</span>
          </motion.h1>

          <motion.p
            className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Explore my coding journey across different platforms and see my problem-solving skills in action.
          </motion.p>

          {/* Coding Platforms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {profiles.map((profile, index) => (
              <motion.div
                key={index}
                className="glass-effect rounded-2xl p-6 group cursor-pointer relative overflow-hidden"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  transition: { duration: 0.3 }
                }}
                onClick={() => window.open(profile.url, '_blank')}
              >
                {/* Platform Header */}
                <div className="flex items-center mb-4">
                  <motion.div
                    className="text-4xl mr-4"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {profile.icon}
                  </motion.div>
                  <div>
                    <h3 className={`text-2xl font-bold text-${profile.color} mb-1`}>
                      {profile.platform}
                    </h3>
                    <p className="text-gray-400 text-sm">{profile.username}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {profile.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {Object.entries(profile.stats).map(([key, value], statIndex) => (
                    <motion.div
                      key={statIndex}
                      className="text-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.2 + statIndex * 0.1 }}
                    >
                      <motion.div
                        className={`text-xl font-bold text-${profile.color} mb-1`}
                        whileHover={{ scale: 1.1 }}
                      >
                        {value}
                      </motion.div>
                      <div className="text-xs text-gray-500 capitalize">{key}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Visit Button */}
                <motion.div
                  className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                >
                  <Button className={`w-full bg-gradient-to-r from-${profile.color} to-${profile.color}/70 hover:from-${profile.color}/80 hover:to-${profile.color} text-black font-semibold`}>
                    Visit Profile →
                  </Button>
                </motion.div>

                {/* Hover Glow */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br from-${profile.color}/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none`}
                />
              </motion.div>
            ))}
          </div>

          {/* GitHub Stats Section */}
          <motion.div
            className="glass-effect rounded-2xl p-8"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <motion.h2
              className="text-3xl font-bold text-neon-blue mb-8 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              GitHub Statistics
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Overall Stats */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Overall Statistics</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Repositories", value: githubStats.totalRepos, icon: "📚" },
                    { label: "Stars Earned", value: githubStats.totalStars, icon: "⭐" },
                    { label: "Commits", value: githubStats.totalCommits, icon: "📝" }
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      className="text-center p-4 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 1.4 + index * 0.2, type: "spring" }}
                      whileHover={{ scale: 1.05, y: -5 }}
                    >
                      <div className="text-2xl mb-2">{stat.icon}</div>
                      <div className="text-2xl font-bold text-neon-green mb-1">{stat.value}</div>
                      <div className="text-xs text-gray-400">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Language Distribution */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Language Distribution</h3>
                <div className="space-y-4">
                  {githubStats.languages.map((lang, index) => (
                    <motion.div
                      key={index}
                      className="space-y-2"
                      initial={{ x: -100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.6 + index * 0.2 }}
                    >
                      <div className="flex justify-between">
                        <span className="text-gray-300 font-medium">{lang.name}</span>
                        <span className="text-neon-blue font-bold">{lang.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: lang.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${lang.percentage}%` }}
                          transition={{ delay: 1.8 + index * 0.2, duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pinned Repositories */}
            <motion.div
              className="mt-8"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2.0 }}
            >
              <h3 className="text-xl font-semibold text-white mb-6">Pinned Repositories</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "awesome-portfolio", stars: 45, language: "React" },
                  { name: "data-structures", stars: 23, language: "Python" },
                  { name: "api-gateway", stars: 67, language: "Node.js" },
                ].map((repo, index) => (
                  <motion.div
                    key={index}
                    className="p-4 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 hover:border-neon-green transition-colors duration-300 cursor-pointer"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 2.2 + index * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-neon-green">{repo.name}</h4>
                      <span className="text-xs text-gray-400">⭐ {repo.stars}</span>
                    </div>
                    <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded">{repo.language}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Profiles;
