import { Geist, Geist_Mono, Noto_Sans } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Илья - FullStack разработчик",
  description: "Я Илья — веб-разработчик из Красноярска, студент ЛЭТИ (Питер). Делаю сайты для бизнеса на Next Js и Go — от лендингов до сайтов с бронированием. Окончил с отличием курс Яндекс Лицея по веб-разработке.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${notoSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
