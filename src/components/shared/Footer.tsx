
import Link from "next/link";
import logo from "@/assets/logo.png";
import Image from "next/image";

const Footer = () => {
    return (
     <section className="container mx-auto"> 
    <footer className="flex min-h-[70px] items-center justify-between
    border-t border-[#1c1d21] bg-[#090a0d] px-5">
      {/* <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-5"> */}

        
        <Link
          href="/"
          className="flex items-center gap-2 text-white"
        >
          <Image
            src={logo}
            alt="FITLOG"
            width={16}
            height={16}
            className="h-3 w-3 object-contain"
          />
          <span className="text-xs font-extrabold tracking-wide">
            FITLOG
          </span>
        </Link>

       
        <p className="text-[10px] text-[#777c88]">
          © 2026 FitLog — Workout Library. Train hard, log honest.
        </p>

      {/* </div> */}
    </footer>
    </section>

    
  );
};

export default Footer;

        
