import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import ChatWidget from "@/components/ChatWidget";

export const metadata: Metadata = {
  title: "Shery Cafe — Taste, Vibe & Entertainment",
  description:
    "Premium cafe & lounge: gourmet food, specialty coffee, sheesha lounge and gaming arena. Order online, reserve tables, play.",
};

// Critical layout styles as inline styles — these travel with the HTML
// and cannot be broken by network-level CSS modification or caching.
// Uses auto-fit grids and clamp() font sizes so the layout stays correct
// even if the external stylesheet arrives truncated.
const criticalStyles = `
  .text-white { color: #ffffff !important; }
  .text-zinc-50 { color: #fafafa !important; }
  .text-zinc-100 { color: #f4f4f5 !important; }
  .text-zinc-200 { color: #e4e4e7 !important; }
  .text-zinc-300 { color: #d4d4d8 !important; }
  .text-zinc-400 { color: #a1a1aa !important; }
  .text-gold-400 { color: #F59E0B !important; }
  .text-gold-500 { color: #D97706 !important; }

  /* Headline sizes that scale with the screen, no breakpoints needed */
  .text-5xl { font-size: clamp(2.75rem, 7vw, 4.75rem) !important; line-height: 1.05 !important; }
  .text-4xl { font-size: clamp(2.25rem, 5vw, 3.25rem) !important; line-height: 1.1 !important; }
  .text-xl { font-size: 1.25rem !important; line-height: 1.75rem !important; }

  /* Responsive grids without media queries — auto-fit columns */
  .auto-grid {
    display: grid !important;
    gap: 1.25rem !important;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)) !important;
  }
  .sm\\:grid-cols-2 {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) !important;
  }
  .md\\:grid-cols-3 {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) !important;
  }
  .md\\:grid-cols-4 {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)) !important;
  }
  .md\\:grid-cols-5 {
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)) !important;
  }
  .md\\:col-span-2, .md\\:col-span-3 {
    grid-column: auto !important;
  }
  .lg\\:grid-cols-3 {
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)) !important;
  }
  .lg\\:grid-cols-4 {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)) !important;
  }
  .xl\\:grid-cols-4 {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)) !important;
  }

  /* Desktop nav appears, hamburger hides, on wider screens */
  @media (min-width: 768px) {
    .md\\:flex { display: flex !important; }
    .md\\:hidden { display: none !important; }
  }
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <style dangerouslySetInnerHTML={{ __html: criticalStyles }} />
      </head>
      <body className="bg-ink-950 text-zinc-100 font-sans antialiased min-h-screen overflow-x-clip">
        <Navbar />
        <main className="min-h-[80vh]">{children}</main>
        <CartDrawer />
        <ChatWidget />
      </body>
    </html>
  );
}