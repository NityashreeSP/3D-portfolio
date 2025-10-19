import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
  const sectionRef = useRef(null);
  const projectRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const [active, setActive] = useState(null);

  useGSAP(() => {
    gsap.fromTo(sectionRef.current, { opacity: 0 }, { opacity: 1, duration: 1.5 });

    projectRefs.forEach((ref, index) => {
      gsap.fromTo(
        ref.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  const toggleProject = (id) => {
    setActive(active === id ? null : id);
  };

  return (
    <section id="work" ref={sectionRef} className="app-showcase py-16 px-6">
      <h1 className="text-center text-4xl font-bold text-white mb-12">
        My Projects:
      </h1>
      
      {/* ✅ Grid layout 2x2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Project 1 */}
        <div
          ref={projectRefs[0]}
          className="project-card bg-[#1e1e2f] p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
          onClick={() => toggleProject(1)}
        >
          <img
            src="/images/project1.png"
            alt="Chat App"
            className="w-full h-56 object-cover rounded-xl"
          />
          <h2 className="text-2xl font-semibold text-white mt-4">Click safe</h2>
          <p className="text-white/70"> Click here to know more about this </p>

          {active === 1 && (
            <div className="mt-3 text-white">
              <p>
                cybersecurity education platform targeting diverse demographics with accessible UI/UX and gamified learning modules.
              </p>
              <div className="flex gap-4 mt-3">
                <a
                  href=" https://github.com/NityashreeSP/ByteFusion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  GitHub
                </a>
                <a
                  href="
                         https://code-fury.onrender.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:underline"
                >
                  Live Site
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Project 2 */}
        <div
          ref={projectRefs[1]}
          className="project-card bg-[#1e1e2f] p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
          onClick={() => toggleProject(2)}
        >
          <img
            src="/images/project2.png"
            alt="Library App"
            className="w-full h-56 object-cover rounded-xl"
          />
          <h2 className="text-2xl font-semibold text-white mt-4">Resturant management System</h2>
          <p className="text-white/70"> Click here to know more about this </p>
          

          {active === 2 && (
            <div className="mt-3 text-white">
              <p>Book management with search, add, and remove functionality.</p>
              <div className="flex gap-4 mt-3">
                <a
                  href="https://github.com/NityashreeSP/Restuarant-booking.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  GitHub
                </a>
                
              </div>
            </div>
          )}
        </div>

        {/* Project 3 */}
        <div
          ref={projectRefs[2]}
          className="project-card bg-[#1e1e2f] p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
          onClick={() => toggleProject(3)}
        >
          <img
            src="/images/project3.png"
            alt="E-Library"
            className="w-full h-56 object-cover rounded-xl"
          />
          <h2 className="text-2xl font-semibold text-white mt-4">Chat Nest</h2>
          <p className="text-white/70"> Click here to know more about this </p>

          {active === 3 && (
            <div className="mt-3 text-white">
              <p>
                real-time MERN stack chat application featuring video calling, friend requests, and
 customizable themes.
              </p>
              <div className="flex gap-4 mt-3">
                <a
                  href="https://github.com/NityashreeSP/Chat-Nest "
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  GitHub
                </a>
                <a
                  href="
https://chat-nest-0nc3.onrender.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:underline"
                >
                  Live Site
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Project 4 */}
        <div
          ref={projectRefs[3]}
          className="project-card bg-[#1e1e2f] p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
          onClick={() => toggleProject(4)}
        >
          <img
            src="/images/project4.jpg"
            alt="Finance tracker"
            className="w-full h-56 object-cover rounded-xl"
          />
          <h2 className="text-2xl font-semibold text-white mt-4">Fund Flow</h2>
          <p className="text-white/70"> Click here to know more about this </p>

          {active === 4 && (
            <div className="mt-3 text-white">
              <p>
                 financial transparency platform enabling real-time tracking and visualization of institutional 
fund allocation across departments, projects, and vendors. 
              </p>
              <div className="flex gap-4 mt-3">
                <a
                  href="https://github.com/Thirumalegowdabv/B4-bnb "
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  GitHub
                </a>
              
              </div>
            </div>
          )}
        </div>
      </div>
      
    </section>
  );
};

export default ShowcaseSection;
