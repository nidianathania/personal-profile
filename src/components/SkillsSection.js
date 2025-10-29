export default function SkillsSection() {
  // Warna unik untuk tiap card
  const cardColors = ["#F0E7FF", "#E0EAFE", "#FFE978", "#E0EAFE"];

  return (
    <section className="w-full min-h-[476px] flex flex-col items-center justify-center bg-[#FFFFFF] border border-[#E5E7EB] px-8 py-10">
      {/* Judul */}
      <h2 className="font-[Poppins] font-bold text-[30px] leading-[30px] text-[#232946] text-center mb-12">
        My Skills
      </h2>

      {/* Container card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-[976px] bg-transparent">
        {[
          {
            title: "UI/UX Design",
            desc: "Creating user-friendly and attractive interfaces.",
            icon: require("../assets/images/icon1.png"),
          },
          {
            title: "Web Development",
            desc: "Building responsive and modern web applications.",
            icon: require("../assets/images/icon2.png"),
          },
          {
            title: "Branding",
            desc: "Designing strong and recognizable visual identities.",
            icon: require("../assets/images/icon3.png"),
          },
          {
            title: "Motion Graphics",
            desc: "Animating visuals for engaging user experiences.",
            icon: require("../assets/images/icon4.png"),
          },
        ].map((skill, index) => (
          <div
            key={index}
            className={`flex flex-col items-center justify-center text-center w-[220px] h-[192px] rounded-2xl border border-[#E5E7EB] shadow-[0_1px_3px_#0000001A,0_1px_2px_#0000001A] p-4`}
            style={{ backgroundColor: cardColors[index] }}
          >
            {/* Icon */}
            <img
              src={skill.icon}
              alt={skill.title}
              className="w-[40px] h-[36px] mt-2 mb-6"
            />

            {/* Judul di dalam card */}
            <h3 className="font-[Poppins] font-semibold text-[16px] text-[#000000] mb-2">
              {skill.title}
            </h3>

            {/* Deskripsi */}
            <p className="font-[Poppins] font-normal text-[14px] text-[#5A5F73] leading-[20px] px-2">
              {skill.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
