import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "ZYRO — The Next Social Generation",
  description: "اكتشف الفيديوهات، شارك لحظاتك، وكن جزءًا من الجيل الاجتماعي القادم.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
