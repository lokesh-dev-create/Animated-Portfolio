
import { motion } from "framer-motion";

const LoadingSpinner = () => {
  return (
    <motion.div 
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="relative">
        <motion.div
          className="w-20 h-20 border-4 border-neon-blue rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          style={{
            borderTopColor: "transparent",
            borderRightColor: "transparent"
          }}
        />
        <motion.div
          className="absolute inset-0 w-20 h-20 border-4 border-neon-purple rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          style={{
            borderBottomColor: "transparent",
            borderLeftColor: "transparent"
          }}
        />
      </div>
    </motion.div>
  );
};

export default LoadingSpinner;
