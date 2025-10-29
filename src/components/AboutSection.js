import React from "react";

export default function AboutSection() {
  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-center bg-[#FFFFFF] border border-[#E5E7EB] text-black px-4 sm:px-6 py-10 md:py-20 gap-12 md:gap-24">
      
      {/* FOTO PROFIL */}
      <div className="flex justify-center md:justify-end md:w-[464px] mb-8 md:mb-0 relative">
        <div className="w-full max-w-[464px] h-auto flex items-center justify-center">
          <img
            src={require("../assets/images/about-profile.png")}
            alt="Profile"
            className="w-[200px] sm:w-[288px] h-[200px] sm:h-[288px] rounded-[16px] border-[4px] border-[#E0EAFE] shadow-[0_20px_25px_#0000001A,0_8px_10px_#0000001A] object-cover md:ml-[88px]"
          />
        </div>
      </div>

      {/* BAGIAN TEKS */}
      <div className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
        
        {/* Judul */}
        <h2 className="font-[Poppins] font-bold text-[26px] sm:text-[30px] leading-[30px] text-[#232946] mb-4 sm:mb-6">
          About Me
        </h2>

        {/* Deskripsi */}
        <p className="font-[Poppins] font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[28px] text-[#5A5F73] max-w-full sm:max-w-[454px] mb-6 sm:mb-10">
          I’m a creative designer and developer who loves turning ideas into
          beautiful, functional digital experiences.
        </p>

        {/* Skill Buttons */}
        <ul className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 w-full md:w-[464px] items-center rounded-lg mb-6 sm:mb-10">
          {["UI/UX Design", "Web Development", "Branding", "Motion Graphics"].map((skill, index) => (
            <li
              key={index}
              className="flex items-center justify-start gap-2 w-[130px] sm:w-[136px] h-[36px] bg-[#F0E7FF] border border-[#E5E7EB] rounded-lg pl-3"
            >
              <img
                src={require("../assets/images/check-icon.png")}
                alt="Check"
                className="w-[12px] h-[14px]"
              />
              <span className="font-[Poppins] font-semibold text-[12px] sm:text-[14px] leading-[100%] text-[#7755FF]">
                {skill}
              </span>
            </li>
          ))}
        </ul>

        {/* Tombol Let's Connect */}
        <button className="flex items-center justify-center gap-3 w-[180px] sm:w-[200px] h-[48px] rounded-xl bg-gradient-to-r from-[#7755FF] to-[#FF54B0] border border-[#E5E7EB] shadow-[0_4px_6px_#0000001A,0_2px_4px_#0000001A] font-[Poppins] font-semibold text-[14px] sm:text-[16px] text-white">
          <img
            src={require("../assets/images/send-icon.png")}
            alt="Send Icon"
            className="w-[16px] h-[16px]"
          />
          Let’s Connect
        </button>
      </div>
    </section>
  );
}