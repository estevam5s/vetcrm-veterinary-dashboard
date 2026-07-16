import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VetCRM — Gestão para Clínicas Veterinárias",
    short_name: "VetCRM",
    description: "Gestão completa para clínicas veterinárias: prontuário, agenda, tutores e financeiro.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1220",
    theme_color: "#0d9488",
    lang: "pt-BR",
    icons: [
      { src: "/icon-512.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
