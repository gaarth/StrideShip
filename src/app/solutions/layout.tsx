import "@/components/landing/landing.css";
import { ssSans } from "@/components/landing/fonts";
import { Navbar } from "@/components/sections/navbar";

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`ss ${ssSans.variable}`}>
      <Navbar />
      {children}
    </div>
  );
}
