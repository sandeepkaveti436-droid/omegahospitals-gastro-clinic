import "./globals.css";
import { cn } from "@/src/lib/utils";
import Navbar from "@/src/components/Navbar"; // Adjust path if different
import MobileBottomNav from "@/src/components/MobileBottomNav"; // Adjust path if different

export const metadata = {
  title: "Omega Hospitals | Gastro & Bariatric Surgery",
  description: "Advanced Robotic Surgical Gastro Clinic in Gachibowli",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased font-sans bg-white">
        {/* Top Navigation - Visible on all devices */}
        <Navbar />

        {/* 
            Main Content Wrapper 
            - pb-[75px] ensures the MobileBottomNav doesn't cover content on mobile 
            - md:pb-0 removes that padding on desktop
        */}
        <main className="min-h-screen pb-[75px] md:pb-0">
          {children}
        </main>

        {/* 
            Mobile Bottom Navigation 
            - This component internally handles the 'md:hidden' logic 
        */}
        <MobileBottomNav />
      </body>
    </html>
  );
}