import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const certificates = {
  technical: [
    { name: "Summer Internship I", img: "/images/cer1.jpg" },
    { name: "Samsung innovation campus Hackathon", img: "/images/cer2.jpg" },
    { name: "FCI Mini Engineering project", img: "/images/cer3.jpg" },
    { name: "Learn Tube AI", img: "/images/cer4.jpg" },
    { name: "Code fury 8.0", img: "/images/cer9.jpg" },
    { name: "Bit n Build 2025", img: "/images/cer10.jpg" },
    { name: "Full Stack Web development", img: "/images/cer11.jpg" },
  ],
  nonTechnical: [
    { name: "Impetus volunteer 2025", img: "/images/cer5.jpg" },
    { name: "Draw Your Dreams Volunteer 2024", img: "/images/cer6.jpg" },
    { name: "Utsav 2025", img: "/images/cer7.jpg" },
    { name: "Akashotsav 2024", img: "/images/cer8.jpg" },
  ],
};

const Certificates = () => {
  const [activeTab, setActiveTab] = useState("technical");
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="section-padding bg-black from-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <h2 className="text-4xl font-extrabold text-center mb-10 tracking-wide">
          📜 Certificates
        </h2>

        {/* Tabs */}
        <div className="flex justify-center mb-10 space-x-6">
          <button
            className={`px-6 py-2 rounded-full text-lg font-medium transition-all duration-300 ${
              activeTab === "technical"
                ? "bg-blue-600 shadow-lg"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
            onClick={() => setActiveTab("technical")}
          >
            💻 Technical
          </button>
          <button
            className={`px-6 py-2 rounded-full text-lg font-medium transition-all duration-300 ${
              activeTab === "nonTechnical"
                ? "bg-green-600 shadow-lg"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
            onClick={() => setActiveTab("nonTechnical")}
          >
            🌐 Non-Technical
          </button>
        </div>

        {/* Certificates Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certificates[activeTab].map((cert, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-gray-800 rounded-xl p-6 cursor-pointer shadow-xl hover:shadow-2xl border border-gray-700"
              onClick={() => setSelectedCert(cert)}
            >
              <p className="text-xl font-semibold mb-2">{cert.name}</p>
              <p className="text-sm text-gray-400">Click to view</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal Preview */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-900 p-6 rounded-2xl shadow-2xl relative max-w-3xl w-full"
              >
                {/* Close Button */}
                <button
                  className="absolute top-3 right-3 text-gray-400 hover:text-white text-2xl"
                  onClick={() => setSelectedCert(null)}
                >
                  ✕
                </button>

                {/* Certificate Content */}
                <h3 className="text-2xl font-bold mb-4">{selectedCert.name}</h3>
                <img
                  src={selectedCert.img}
                  alt={selectedCert.name}
                  className="w-full rounded-lg shadow-lg"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Certificates;
