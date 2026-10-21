
import Link from "next/link";
import logo from "@/assets/logo.png";
import Image from "next/image";

const Footer = () => {
    return (
        
            
      <footer className="border-t border-[#242731] bg-[#0e1014]">
        <hr />
        <div className="mx-auto flex max-w-[1100px] flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-white">
            <Image src={logo} alt="FITLOG" />
            <p>FITLOG</p>
          </Link>

          <p className="text-[9px] text-[#777c88]">
            © 2026 FitLog — Workout Library. Train hard, log honest.
          </p>
        </div>
      </footer> 
        
    );
};

export default Footer;