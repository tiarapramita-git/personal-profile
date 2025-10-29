import React from "react";
import profile from "../assets/images/profile.webp";

function ProfileCard() {
  return (
    <section
      id="ProfileCard"
      className="relative w-full bg-gradient-to-br from-[#E0EAFE] to-[#F9E5FF] border-t border-[#E5E7EB] overflow-hidden"
    >
      {/* desktop had large height; keep it on md+ so desktop appearance unchanged */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-col md:flex-row items-center justify-between px-4 md:px-20 py-12 md:py-20 md:h-[699px]">
        {/* Text */}
        <div className="max-w-xl w-full text-center md:text-left">
          <p className="text-sm text-primary font-semibold mb-2">Hello, I’m</p>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-800 leading-snug mb-4">
            Tiara Pramita Sari
            <br />
            <span className="text-primary text-lg md:text-2xl">Creative Designer & UI/UX Developer</span>
          </h1>

          <p className="text-gray-600 mb-6 md:mb-8 leading-relaxed text-sm sm:text-base">
            Passionate in creating beautiful and functional digital experiences.
            I blend creativity and technology to make impactful solutions for
            users and brands.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center px-5 py-3 text-white text-sm font-medium rounded-[12px] bg-gradient-to-r from-[#7755FF] to-[#FF54B0] shadow-md hover:opacity-90 transition w-full sm:w-auto"
            >
              See My Work
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-3 text-[#7755FF] text-sm font-medium rounded-[12px] border border-[#7755FF] hover:bg-[#7755FF] hover:text-white transition w-full sm:w-auto"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="relative mt-8 md:mt-0 flex-shrink-0 flex justify-center md:justify-end w-full md:w-auto">
          {/* Decorative blur kept only from sm up */}
          <div className="hidden sm:block pointer-events-none absolute -top-12 -right-8 w-56 h-56 bg-purple-200 rounded-full blur-2xl opacity-40"></div>

          <div className="relative">
            <div className="w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white flex items-center justify-center">
              <img src={profile} alt="Tiara Pramita Sari" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfileCard;
