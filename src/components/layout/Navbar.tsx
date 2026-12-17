import Link from "next/link";
import { Button } from "@/components/ui/Button";

const navItems = [
  { label: "Nav 1", href: "#" },
  { label: "Nav 2", href: "#" },
  { label: "Nav 3", href: "#" },
  { label: "Nav 4", href: "#" },
];

export function Navbar() {
  return (
    <header className="h-16 w-full bg-[#f4f4f4]">
      <div className="flex h-full items-center px-6">
        {/* Logo placeholder */}
        <Link href="/" aria-label="Home" className="block h-6 w-[110px] shrink-0 bg-[#bdbdbd]" />

        <nav aria-label="Primary" className="ml-8 hidden items-center gap-8 md:flex lg:ml-[281px]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[14px] leading-none text-[#666] transition-colors hover:text-[#111]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-6">
          <Link href="#" className="text-[14px] leading-none text-[#111] hover:opacity-70">
            Sign In
          </Link>
          <Button variant="dark">Join as a Creator</Button>
        </div>
      </div>
    </header>
  );
}
