import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChengetAi Zim | AgroSave",
  description: "Zimbabwe-first post-harvest operations and agricultural intelligence.",
  applicationName: "ChengetAi Zim",
  icons: { icon: "/brand/chengetai-mark.svg", shortcut: "/brand/chengetai-mark.svg", apple: "/brand/chengetai-mark.svg" }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102d24"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZW">
      <body>{children}</body>
    </html>
  );
}
