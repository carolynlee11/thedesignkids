import "./globals.css";
import localFont from "next/font/local";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";

const editorial = localFont({
  src: [
    {
      path: "./fonts/PPEditorialNew-Ultralight-BF644b21500d0c0.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/PPEditorialNew-UltralightItalic-BF644b214ff1e9b.otf",
      weight: "200",
      style: "italic",
    },
    {
      path: "./fonts/PPEditorialNew-Regular-BF644b214ff145f.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/PPEditorialNew-Ultrabold-BF644b21500840c.otf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-editorial",
  display: "swap",
});

const switzer = localFont({
  src: [
    { path: "./fonts/Switzer-Thin.otf", weight: "100", style: "normal" },
    { path: "./fonts/Switzer-ThinItalic.otf", weight: "100", style: "italic" },

    { path: "./fonts/Switzer-Extralight.otf", weight: "200", style: "normal" },
    { path: "./fonts/Switzer-ExtralightItalic.otf", weight: "200", style: "italic" },

    { path: "./fonts/Switzer-Light.otf", weight: "300", style: "normal" },
    { path: "./fonts/Switzer-LightItalic.otf", weight: "300", style: "italic" },

    { path: "./fonts/Switzer-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/Switzer-Italic.otf", weight: "400", style: "italic" },

    { path: "./fonts/Switzer-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/Switzer-MediumItalic.otf", weight: "500", style: "italic" },

    { path: "./fonts/Switzer-Semibold.otf", weight: "600", style: "normal" },
    { path: "./fonts/Switzer-SemiboldItalic.otf", weight: "600", style: "italic" },

    { path: "./fonts/Switzer-Bold.otf", weight: "700", style: "normal" },
    { path: "./fonts/Switzer-BoldItalic.otf", weight: "700", style: "italic" },

    { path: "./fonts/Switzer-Extrabold.otf", weight: "800", style: "normal" },
    { path: "./fonts/Switzer-ExtraboldItalic.otf", weight: "800", style: "italic" },

    { path: "./fonts/Switzer-Black.otf", weight: "900", style: "normal" },
    { path: "./fonts/Switzer-BlackItalic.otf", weight: "900", style: "italic" },
  ],
  variable: "--font-switzer",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${editorial.variable} ${switzer.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>

        {/* Custom cursor controller + visual */}
        <Cursor />
        <div id="cursor" aria-hidden="true" />
      </body>
    </html>
  );
}
