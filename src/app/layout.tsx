import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "QHSE PreventiePlatform",
  description: "Centraal platform voor preventie, veiligheid en QHSE-beheer"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="nl"><body>{children}</body></html>;
}
