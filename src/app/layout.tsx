import type { Metadata } from "next";
import { AppProviders } from "@/components/AppProviders";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ortografía Socrática 3.º | American School of Bilbao",
  description:
    "Entrenador ortográfico determinista basado en diálogo socrático y repetición adaptativa para 3.º de Educación Primaria (Decreto 77/2023 · Gobierno Vasco · LOMLOE). Autoría de Jokin Bitorika (American School of Bilbao).",
  authors: [{ name: "Jokin Bitorika" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#fdfaff] text-slate-800 selection:bg-rose-200 selection:text-slate-900">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
