export default function ProfileSection() {
  return (
    <section className="w-full min-h-[699px] flex flex-col md:flex-row items-center justify-between px-8 md:px-20 border border-[#E5E7EB] bg-gradient-to-r from-[#E0EAFE] to-[#F9E5FF] py-10 md:py-0">
      
      {/* KIRI: TEKS */}
      <div className="max-w-lg space-y-6 md:w-1/2">
        {/* Teks kecil */}
        <p className="font-[Poppins] font-bold text-[14px] tracking-[1.4px] text-white bg-[#7755FF] inline-block px-3 py-1 rounded-md shadow-sm">
          Hello, I’m
        </p>

        {/* Judul besar */}
        <h1 className="font-[Poppins] font-extrabold text-[48px] leading-[48px] text-[#000000]">
          Creative Designer & Frontend Developer
        </h1>

        {/* Deskripsi */}
        <p className="font-[Poppins] font-normal text-[18px] text-[#5A5F73]">
          Passionate about creating beautiful and functional digital experiences.
        </p>

        {/* Tombol */}
        <div className="flex gap-6 pt-4">
          <button className="bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white px-6 py-3 rounded-xl shadow-[0_10px_15px_#0000001A,0_4px_6px_#0000001A] font-[Poppins] font-semibold text-[16px]">
            See My Work
          </button>
          <button className="border border-[#7755FF] text-[#7755FF] px-6 py-3 rounded-xl font-[Poppins] font-semibold text-[16px] bg-transparent hover:bg-[#7755FF] hover:text-white transition">
            Contact Me
          </button>
        </div>

        {/* ICON SOSIAL MEDIA */}
        <div className="flex gap-6 pt-6">
          <img src={require("../assets/images/sosial1.png")} alt="Social 1" className="w-[21px] h-[24px]" />
          <img src={require("../assets/images/sosial2.png")} alt="Social 2" className="w-[23px] h-[24px]" />
          <img src={require("../assets/images/sosial3.png")} alt="Social 3" className="w-[24px] h-[24px]" />
          <img src={require("../assets/images/sosial4.png")} alt="Social 4" className="w-[21px] h-[24px]" />
        </div>
      </div>

{/* KANAN: FOTO PROFIL */}
<div className="relative flex items-center justify-center md:w-1/2 mt-10 md:mt-0">
  {/* Lingkaran gradient background */}
  <div className="absolute w-[280px] h-[280px] rounded-full bg-gradient-to-r from-[#FF54B0] via-[#7755FF] to-[#FFE978] opacity-40 -translate-x-12 -translate-y-3 -z-10"></div>

  {/* Foto profil */}
  <img
    src={require("../assets/images/profile.png")}
    alt="Profile"
    className="relative w-[256px] h-[256px] rounded-full border-[4px] border-white shadow-[0_25px_50px_#00000040] object-cover z-10"
  />
</div>

    </section>
  );
}
