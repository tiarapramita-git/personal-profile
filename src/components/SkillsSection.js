import React from "react";
import uiux from "../assets/images/uiux.png";
import graphic from "../assets/images/graphic.png";
import frontend from "../assets/images/frontend.png";
import soft from "../assets/images/soft.png";

function SkillsSection() {
  const skills = [
    {
      title: "UI/UX Design",
      desc: "Figma, Adobe XD, Sketch",
      icon: uiux,
      bg: "#F0E7FF",
      textColor: "#E14CFD",
    },
    {
      title: "Frontend Dev",
      desc: "React, Vue, Tailwind",
      icon: frontend,
      bg: "#E6EDFF",
      textColor: "#7755FF",
    },
    {
      title: "Branding",
      desc: "Logo, Identity, Print",
      icon: graphic,
      bg: "#FFF4C8",
      textColor: "#D6A400",
    },
    {
      title: "Motion Graphic",
      desc: "After Effects, Lottie",
      icon: soft,
      bg: "#E6EDFF",
      textColor: "#5172FF",
    },
  ];

  return (
    <section id="skills" className="py-16 px-10 bg-white text-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-10">My Skills</h2>

      <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto justify-center">
        {skills.map((skill) => (
          <div
            key={skill.title}
            className="flex flex-col items-center justify-center w-[220px] h-[192px] rounded-[16px] border-[4px] shadow-[0_20px_25px_rgba(0,0,0,0.1),0_8px_10px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 mx-auto"
            style={{ borderColor: skill.bg, backgroundColor: skill.bg }}
          >
            <img src={skill.icon} alt={skill.title} className="w-8 h-8 mb-3" />
            <h3
              className="text-base font-semibold mb-1"
              style={{ color: skill.textColor }}
            >
              {skill.title}
            </h3>
            <p className="text-gray-700 text-sm">{skill.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;