import React from "react";
import ppi from "../assets/images/ppi.png";
import sig from "../assets/images/sig.png";
import ngalup from "../assets/images/ngalup.webp";

function PortfolioSection() {
  const works = [
    {
      title: "Graphic Design for PPI",
      tags: "Graphic Design, Marketing",
      image: ppi,
    },
    {
      title: "Helpdesk Support for SIG",
      tags: "Troubleshooting, Networking",
      image: sig,
    },
    {
      title: "Creative Design for Ngalup.co",
      tags: "Content Design, Branding",
      image: ngalup,
    },
  ];

  return (
    <section id="portfolio" className="py-20 px-10 bg-white text-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-10">Portfolio</h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {works.map((w) => (
          <div
            key={w.title}
            className="bg-gray-100 rounded-xl overflow-hidden shadow hover:shadow-xl transition transform hover:-translate-y-1"
          >
            {/* Gambar */}
            <img
              src={w.image}
              alt={w.title}
              className="w-full h-48 object-cover"
            />

            {/* Konten */}
            <div className="p-5 text-left">
              <h3 className="font-semibold text-gray-800 mb-1">{w.title}</h3>
              <p className="text-sm text-gray-600">{w.tags}</p>
            </div>
          </div>
        ))}
      </div>

      <a
        href="https://www.linkedin.com/in/tiarapramitasari/"
        target="_blank"
        rel="noreferrer"
        className="mt-10 inline-block bg-gradient-to-r from-secondary to-primary text-white px-6 py-2 rounded-xl"
      >
        More on LinkedIn
      </a>
    </section>
  );
}

export default PortfolioSection;