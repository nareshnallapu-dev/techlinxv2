import { LogoWhite } from "./Navbar.jsx";

export default function Footer() {
  return (
    <footer className="bg-brand-950 px-4 py-8 text-sm text-brand-200 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <LogoWhite light />
        <p>© {new Date().getFullYear()} Techlinx. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="javascript:(void)" className="hover:text-white">Privacy</a>
          <a href="javascript:(void)" className="hover:text-white">Terms</a>
        </div>
      </div>
    </footer>
  );
}
