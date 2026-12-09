import Image from "next/image";
import Link from "next/link";
import { publicAsset } from "../lib/public-asset";
import ThemeToggle from "./theme-toggle";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="site-brand" href="/" aria-label="Portfolio home">
          <Image
            className="profile-picture"
            src={publicAsset("/profile.png")}
            alt="Profile"
            width={1024}
            height={1024}
            priority
          />
          <span className="site-name">DisketteFox</span>
        </Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}