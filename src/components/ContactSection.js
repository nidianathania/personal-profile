import React from "react";
import emailIcon from "../assets/images/email.png";
import phoneIcon from "../assets/images/telpon.png";
import sosial1 from "../assets/images/sosial1.png";
import sosial2 from "../assets/images/sosial2.png";
import sosial3 from "../assets/images/sosial3.png";
import sosial4 from "../assets/images/sosial4.png";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="w-full min-h-[684px] bg-[#F0E7FF] flex justify-center items-center px-4 sm:px-6 py-12"
    >
      {/* Container utama */}
      <div className="w-full max-w-[896px] flex flex-col md:flex-row justify-between gap-8 md:gap-0">
        
        {/* KIRI - Info Kontak */}
        <div className="w-full md:w-[387px] flex flex-col justify-between h-full">
          {/* Bagian atas */}
          <div>
            <h2 className="text-[26px] sm:text-[30px] font-bold text-[#232946] mb-4">
              Contact Me
            </h2>
            <p className="text-[16px] sm:text-[18px] text-[#5A5F73] mb-6 sm:mb-8 leading-6">
              Feel free to reach out if you have any questions or collaboration ideas.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <img src={emailIcon} alt="email" className="w-4 h-4" />
                <span className="text-[#7755FF] font-semibold text-[16px]">
                  nidianathania@gmail.com
                </span>
              </div>
              <div className="flex items-center gap-3">
                <img src={phoneIcon} alt="phone" className="w-4 h-4" />
                <span className="text-[#7755FF] font-semibold text-[16px]">
                  +62 858-5561-4544
                </span>
              </div>
            </div>
          </div>

          {/* Sosial Media */}
          <div className="flex gap-4 mt-8 md:mt-12">
            <img src={sosial1} alt="social 1" className="w-[23.25px] h-[24px]" />
            <img src={sosial2} alt="social 2" className="w-[24px] h-[24px]" />
            <img src={sosial3} alt="social 3" className="w-[23.25px] h-[24px]" />
            <img src={sosial4} alt="social 4" className="w-[24px] h-[24px]" />
          </div>
        </div>

        {/* KANAN - Card Form */}
        <div className="w-full md:w-[413px] bg-white border border-gray-200 rounded-2xl shadow-lg p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <label className="block text-[16px] font-semibold text-[#232946] mb-2">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full h-[50px] border border-[#E0EAFE] rounded-lg px-4 text-[#ADAEBC] focus:outline-none focus:ring-2 focus:ring-[#7755FF]"
            />
          </div>

          <div>
            <label className="block text-[16px] font-semibold text-[#232946] mb-2 mt-4">
              Email
            </label>
            <input
              type="email"
              placeholder="Your email"
              className="w-full h-[50px] border border-[#E0EAFE] rounded-lg px-4 text-[#ADAEBC] focus:outline-none focus:ring-2 focus:ring-[#7755FF]"
            />
          </div>

          <div>
            <label className="block text-[16px] font-semibold text-[#232946] mb-2 mt-4">
              Message
            </label>
            <textarea
              placeholder="Your message"
              className="w-full h-[120px] border border-[#E0EAFE] rounded-lg px-4 py-2 text-[#ADAEBC] focus:outline-none focus:ring-2 focus:ring-[#7755FF]"
            ></textarea>
          </div>

          <button className="w-full h-[48px] rounded-xl bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white font-semibold shadow-md hover:opacity-90 transition-all duration-300 mt-4">
            Send Message
          </button>
        </div>
      </div>
    </section>
  );
}
