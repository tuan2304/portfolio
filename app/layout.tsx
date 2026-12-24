import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vũ Huỳnh Anh Tuấn, web and mobile developer",
  description:
    "Portfolio of Vu Huynh Anh Tuan, a final-year IT student in Ho Chi Minh City who builds web and mobile apps with Next.js, React Native and Postgres.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e6ecf3" },
    { media: "(prefers-color-scheme: dark)", color: "#360408" },
  ],
};

// Runs before first paint so the saved (or system) theme doesn't flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
