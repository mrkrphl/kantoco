import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";

const display = Source_Serif_4({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-lp-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-lp-body",
});

const title = "Neighborhood Clinic, San Dionisio — sample by KantoCo";
const description =
  "Sample one-page site for a fictional clinic in Barangay San Dionisio, Parañaque. Visit slots, Monday to Saturday hours, and a message button. No doctors, HMOs, or medical claims. Not a real clinic.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description },
};

export default function NeighborhoodClinicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${display.variable} ${body.variable}`}>{children}</div>
  );
}
