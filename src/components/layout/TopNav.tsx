"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import HomeOutlined from "@mui/icons-material/HomeOutlined";
import WorkOutline from "@mui/icons-material/WorkOutlined";
// import PersonOutline from "@mui/icons-material/PersonOutlined"; // About is temporarily hidden.
import DescriptionOutlined from "@mui/icons-material/DescriptionOutlined";
import BuildOutlined from "@mui/icons-material/BuildOutlined";
import { siteConfig } from "@/data/site";

const navIcons = {
  Home: HomeOutlined,
  Projects: WorkOutline,
  // About: PersonOutline,
  Resume: DescriptionOutlined,
  Workshop: BuildOutlined,
};

export function TopNav() {
  const pathname = usePathname();

  return (
    <div className="site-nav font-jb fixed inset-x-0 bottom-0 z-(--z-header) flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="flex items-center rounded-(--radius-full)"
      >
        {siteConfig.navLinks.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);
          const external = link.href.endsWith(".pdf");
          const Icon = navIcons[link.label];
          return (
            <Link
              key={link.href}
              href={link.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-current={isActive ? "page" : undefined}
              className="site-nav-link flex flex-col items-center justify-center text-sm font-medium whitespace-nowrap"
            >
              <Icon className="site-nav-icon" aria-hidden="true" sx={{ fontSize: 26, flexShrink: 0 }} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
