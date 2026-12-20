import { profile } from "@/data/portfolio";

const Footer = () => (
  <footer className="bg-navy text-white/75">
    <div className="wrap flex flex-wrap justify-between gap-4 py-6">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <a href="#top" className="underline underline-offset-4 hover:text-white">
        Back to top
      </a>
    </div>
  </footer>
);

export default Footer;
