"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ChairOutlinedIcon from "@mui/icons-material/ChairOutlined";
import FolderCopyOutlinedIcon from "@mui/icons-material/FolderCopyOutlined";
// import PersonOutline from "@mui/icons-material/PersonOutlined"; // About is temporarily hidden.
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import SportsEsportsOutlinedIcon from "@mui/icons-material/SportsEsportsOutlined";
import { MotionConfig, motion } from "framer-motion";
import { siteConfig } from "@/data/site";

const navIcons = {
  Home: ChairOutlinedIcon,
  Projects: FolderCopyOutlinedIcon,
  // About: PersonOutline,
  Resume: AssignmentIndOutlinedIcon,
  Workshop: SportsEsportsOutlinedIcon,
};

export function TopNav() {
  const pathname = usePathname();

  return (
    <div className="site-nav font-sans fixed inset-x-0 bottom-0 z-(--z-header) flex justify-center px-4">
      <MotionConfig reducedMotion="user">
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
              {isActive && (
                <motion.span
                  layoutId="bottom-nav-active-glass"
                  className="site-nav-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30, mass: 0.8 }}
                  aria-hidden="true"
                />
              )}
              <Icon
                className="site-nav-icon"
                aria-hidden="true"
                sx={{
                  fontSize: "18px",
                  flexShrink: 0,
                  "@media (max-width: 639px)": { fontSize: "16px" },
                }}
              />
              {link.label}
            </Link>
          );
        })}
      </nav>
      </MotionConfig>
    </div>
  );
}
