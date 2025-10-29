export default function Footer() {
  return (
    <footer className="w-full flex flex-col md:flex-row items-center justify-center bg-[#FFFFFF] border-t border-[#E5E7EB] text-center py-4 md:py-6 px-4 md:px-16 gap-2">
      {/* Isi teks dan ikon */}
      <p className="flex flex-row items-center justify-center text-[#5A5F73] font-[Poppins] font-normal text-[14px] leading-[100%] flex-wrap">
        © 2025 My Profile — Made with
        <img
          src={require("../assets/images/heart-icon.png")}
          alt="Love Icon"
          className="w-[14px] h-[20px] mx-1 inline-block"
        />
        by Nidia Nathania
      </p>
    </footer>
  );
}
