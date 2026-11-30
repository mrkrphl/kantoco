import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-lp-display",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lp-body",
});

const title = "Corner Salon, Moonwalk — sample by KantoCo";
const description =
  "Sample one-page site for a fictional salon in Barangay Moonwalk, Parañaque. Services, walk-in hours, and a message button. Not a real salon.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description },
};

export default function CornerSalonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${display.variable} ${body.variable}`}>{children}</div>
  );
}
