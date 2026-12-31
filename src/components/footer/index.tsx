import { Socials } from "./socials";

export const Footer = () => {
  return (
    <footer className="px-10">
      <div className="container flex flex-col md:flex-row items-center justify-between mx-auto border-t border-evening-sea-400/20 py-10 pb-5 gap-5">
        <Socials />
        <p className="text-sm opacity-80">© 2026 Alina Shchehlova</p>
      </div>
    </footer>
  );
};
