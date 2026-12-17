import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Oto Filtre & Yedek Parça | Canlı B2B Katalog & Araç Seçici Demo",
  },
  description:
    "172+ araç markası, 21.517 araç, 108.140 MANN eşleşmesi ve 222.000+ OEM/çapraz kod içeren canlı B2B oto filtre katalog ve araç seçici demosu.",
  robots: { index: false, follow: false },
};

export default function OtoFiltreDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
