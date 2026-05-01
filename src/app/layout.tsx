import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "V-GRID Command Center",
  description: "Digital Twin Dashboard for the V-GRID Thermal Sponge Robot Swarm",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-vgrid-dark text-white antialiased">
        {children}
      </body>
    </html>
  );
}
