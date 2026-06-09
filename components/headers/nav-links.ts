// Landing build — single page. Nav items are #anchor hrefs (no standalone
// routes), except the logo which links "/". Privacy/Terms are real routes
// and live in the footer.
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;
