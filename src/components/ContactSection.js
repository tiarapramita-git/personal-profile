import React from "react";

function ContactSection() {
  return (
    <section id="contact" className="py-20 px-10 bg-purple-50 flex flex-col md:flex-row justify-around items-center">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Me</h2>
        <p className="text-gray-600 mb-4">
          Interested in collaborating or hiring me? Let’s talk about your project!
        </p>
        <p className="text-sm text-gray-700 mb-2">📧 tiarapramitasari@gmail.com</p>
        <p className="text-sm text-gray-700 mb-2">📞 0878-9781-5148</p>
        <p className="text-sm text-gray-700 mb-2">
          🌐 Surabaya, Jawa Timur, Indonesia
        </p>
      </div>

      <form className="bg-white p-6 rounded-xl shadow-md w-full md:w-1/3 mt-6 md:mt-0">
        <input type="text" placeholder="Your Name" className="border w-full p-2 mb-3 rounded" />
        <input type="email" placeholder="Your Email" className="border w-full p-2 mb-3 rounded" />
        <textarea placeholder="Your Message" className="border w-full p-2 mb-3 rounded h-24"></textarea>
        <button className="bg-gradient-to-r from-secondary to-primary text-white w-full py-2 rounded-xl">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default ContactSection;