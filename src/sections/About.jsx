import React from "react";
import { motion } from "framer-motion";



const About = () => {
  return (
    <section className="bg-black text-white min-h-screen flex items-center justify-center pt-24 px-6">
        <div className='absolute top-0 left-0 z-10'>
            <img src='/images/bg.png' alt='background'/>
        </div>
      <motion.div
        className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-12"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* LEFT: Profile Image with animation */}
        <motion.div
          className="relative w-64 h-64 flex items-center justify-center"
          animate={{
            y: [0, -15, 0], // floating effect
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
        >
          {/* Rotating Gradient Ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-8 border-transparent"
            style={{
              background: "conic-gradient(from 0deg, #3b82f6, #9333ea, #3b82f6)",
              maskImage: "radial-gradient(circle, transparent 70%, black 70%)",
              WebkitMaskImage:
                "radial-gradient(circle, transparent 70%, black 70%)",
            }}
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 8,
              ease: "linear",
            }}
          ></motion.div>

          {/* White Circle Glow */}
          <div className="absolute w-72 h-72 rounded-full bg-white opacity-10 blur-2xl"></div>

          {/* Profile Image */}
          <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-white shadow-lg relative z-10">
            <img
              src="/images/sp1.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
       

        {/* RIGHT: Text Content */}
        <motion.div
          className="text-center md:text-left max-w-xl"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1 className="text-4xl font-bold mb-2">
            Hello, I'm <span className="text-blue-400">Nityashree SP</span>
          </h1>
          <h2 className="text-2xl font-semibold mb-4">
            And I'm a <span className="text-purple-400">Web Developer</span>
          </h2>
          <p className="text-gray-300 mb-6">
            "I’m a passionate Web Developer with a strong focus on building responsive, user-friendly,
             and visually stunning websites. I love solving complex problems and bringing creative designs to life."
          </p>
          

          {/* Download CV Button */}
          <motion.a
            href="/images/Nityashree SP- Resume.pdf"
            download="/images/Nityashree SP- Resume.pdf"
            className="inline-block bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download CV
          </motion.a>
        </motion.div>
      </motion.div>
     
    </section>
  );
};

export default About;
