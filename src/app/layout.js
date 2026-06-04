import { Geist, Geist_Mono } from "next/font/google";
import "../styles/main.scss";
import AppProvider from "../providers/AppProviders";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "HHC Salon",
  description: "Helen Hair Company Salon App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
      >
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}