import React from "react";
import profile from "../assets/images/profile.webp";
import pesawat from "../assets/images/pesawat.png";
import lampu from "../assets/images/lampu.png";

function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 px-4 sm:px-6 md:px-20 bg-white flex flex-col md:flex-row items-center justify-center gap-8 border-t border-[#E5E7EB] overflow-hidden"
    >
      {/* Foto Profil: keep desktop size like original on md+ */}
      <div className="flex-shrink-0">
        <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-[288px] md:h-[288px] rounded-lg border-4 border-[#E0EAFE] overflow-hidden shadow-lg mx-auto md:mx-0">
          <img src={profile} alt="Tiara Pramita Sari" className="w-full h-full object-cover" loading="lazy" />
        </div>
      </div>

      {/* Text area */}
      <div className="max-w-xl w-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center md:text-left">About Me</h2>

        <p className="text-gray-600 mb-4 leading-relaxed text-sm sm:text-base text-center md:text-left">
          I'm an Information System student at Universitas Negeri Surabaya with strong interest in Graphic Design and UI/UX.
          I combine creativity and functionality to deliver impactful digital designs and user experiences.
        </p>

        <div className="flex flex-wrap gap-3 mb-6 justify-center md:justify-start">
          {["UI/UX Design", "Web Development", "Branding", "Motion Graphics"].map(skill => (
            <div key={skill} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#E5E7EB] bg-[#F0E7FF]">
              <img src={lampu} alt="" className="w-4 h-4" />
              <span className="text-[#6B3BFF] text-sm font-medium">{skill}</span>
            </div>
          ))}
        </div>

        {/* Button: preserve desktop width on md while mobile full width */}
        <a
          href="mailto:tiarapramitasari@gmail.com"
          className="inline-flex items-center justify-center gap-3 text-white text-base font-medium rounded-lg bg-gradient-to-r from-[#7755FF] to-[#FF54B0] shadow-md hover:opacity-95 transition px-4 py-3 w-full md:w-[464px]"
        >
          <img src={pesawat} alt="" className="w-5 h-5 object-contain" />
          Let’s Connect
        </a>
      </div>
    </section>
  );
}

export default AboutSection;
