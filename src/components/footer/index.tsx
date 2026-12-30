import { Socials } from "./socials";

export const Footer = () => {
  return (
    <footer>
      <div className="container flex items-center justify-between mx-auto py-10 border-t border-evening-sea-400/20">
        <Socials />
        <p className="text-sm">© 2026 Alina Shchehlova</p>
      </div>
    </footer>
  );
};
