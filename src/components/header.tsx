import { Link } from "react-router";
import logo from "@/assets/logo.png";

export const Header = () => {
  return (
    <header>
      <div className="container flex items-center justify-between mx-auto py-10">
        <Link to="/" className="relative inline-block">
          <img src={logo} alt="Logo" className="h-16" />
        </Link>
        <nav>
          <ul></ul>
        </nav>
        <Link
          target="_blank"
          rel="noopener noreferrer"
          to="https://calendly.com/alina-shchehlova-adm"
          className="px-10 py-3 bg-accent text-primary inline-block rounded shadow"
        >
          Book a Call
        </Link>
      </div>
    </header>
  );
};
