import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute:
      "Oto Filtre OEM, Çapraz Kod & Araç Uyumluluk Veritabanı | Canlı Veri Vitrini",
  },
  description:
    "Oto filtre toptancıları ve e-ticaret satıcıları için 3.124 filtre ürünü, 114.117 OEM & rakip çapraz kod (491 marka) ve 21.517 araç eşleştirmesi içeren hazır veri seti.",
  robots: { index: false, follow: false },
};

export default function OtoFiltreDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
