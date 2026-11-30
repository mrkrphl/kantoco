import type { Metadata } from "next";
import { Literata, Nunito_Sans } from "next/font/google";

const display = Literata({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-lp-display",
});

const body = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lp-body",
});

const title = "Kanto Turo-turo, Tambo — sample by KantoCo";
const description =
  "Sample one-page site for a fictional turo-turo in Barangay Tambo, Parañaque. Today’s tray, hours, a made-up corner, and a message button. Not a real carinderia.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description },
};

export default function KantoTuroTuroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${display.variable} ${body.variable}`}>{children}</div>
  );
}
