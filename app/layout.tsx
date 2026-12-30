import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CuandoPodes?",
  description: "Turnos con seña para tatuadores, barberías y salones de uñas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR">
      <body className="bg-white text-neutral-900 antialiased">{children}</body>
    </html>
  );
}
