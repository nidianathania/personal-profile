// src/components/PortoSection.js
import React from "react";
import porto1 from "../assets/images/porto1.png";
import porto2 from "../assets/images/porto2.png";
import porto3 from "../assets/images/porto3.png";

export default function PortoSection() {
  const projects = [
    {
      title: "Dashboard Web App",
      desc: "UI/UX, Frontend",
      badge: "UI Design",
      badgeColor: "bg-[#7755FF]",
      image: porto1,
    },
    {
      title: "Mobile App Landing",
      desc: "Design, Branding",
      badge: "Mobile App",
      badgeColor: "bg-[#FF54B0]",
      image: porto2,
    },
    {
      title: "Motion Graphic",
      desc: "Animation, Video",
      badge: "Motion",
      badgeColor: "bg-[#7755FF]",
      image: porto3,
    },
  ];

  return (
    <section
      id="portfolio"
      className="w-full bg-white border-t border-gray-200 flex flex-col items-center py-16"
    >
      {/* Title */}
      <h2 className="text-[30px] font-bold text-[#232946] font-poppins mb-12 text-center">
        Portofolio
      </h2>

      {/* Cards Container */}
      <div className="w-full max-w-[1104px] flex flex-wrap justify-center gap-x-6 gap-y-6 px-4">
        {projects.map((item, index) => (
          <div
            key={index}
            className="relative w-full sm:w-[48%] md:w-[341px] h-[328px] bg-white border border-gray-200 rounded-2xl shadow-sm hover:scale-[1.02] transition-all duration-300"
          >
            {/* Badge */}
            <div className="absolute top-4 right-4">
              <span
                className={`flex items-center justify-center text-[12px] font-semibold text-[#232946] px-4 py-1 rounded-full bg-white border border-gray-200 shadow-sm`}
              >
                <span className={`${item.badgeColor} bg-clip-text text-transparent`}>
                  {item.badge}
                </span>
              </span>
            </div>

            {/* Image */}
            <div className="w-full h-[224px] overflow-hidden rounded-t-2xl">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Texts */}
            <div className="px-6 py-4 flex flex-col justify-between h-[104px]">
              <h3 className="text-[18px] font-bold text-[#232946] font-poppins mb-1">
                {item.title}
              </h3>
              <p className="text-[14px] text-[#5A5F73] font-poppins">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
