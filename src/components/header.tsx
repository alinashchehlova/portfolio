import { Link } from "react-router";
import logo from "@/assets/logo.png";

export const Header = () => {
  return (
    <header className="px-5 md:px-10">
      <div className="container flex items-center justify-between mx-auto py-10">
        <Link to="/" className="relative inline-block">
          <img src={logo} alt="Logo" className="h-10 md:h-16" />
        </Link>
        <nav>
          <ul></ul>
        </nav>
        <Link
          target="_blank"
          rel="noopener noreferrer"
          to="https://calendly.com/alina-shchehlova-adm"
          className="px-5 py-2 md:px-10 md:py-3 bg-accent text-primary inline-block rounded shadow hover:translate-x-1 transition duration-200"
        >
          Book a Call
        </Link>
      </div>
    </header>
  );
};
