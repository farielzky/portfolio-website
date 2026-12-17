import localFont from "next/font/local";

export const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/InstrumentSerif-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/InstrumentSerif-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const instrumentSans = localFont({
  src: [
    {
      path: "./fonts/InstrumentSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/InstrumentSans-Italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/InstrumentSans-Bold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/InstrumentSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/InstrumentSans-BoldItalic.ttf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const geistMono = localFont({
  src: [
    {
      path: "./fonts/GeistMono-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/GeistMono-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-geist-mono",
  display: "swap",
});
