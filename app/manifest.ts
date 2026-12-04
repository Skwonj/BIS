import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BIS — Be there. Meet your people.",
    short_name: "BIS",
    description: "Находи компанию на концерты, фестивали и городские события.",
    start_url: "/",
    display: "standalone",
    background_color: "#090713",
    theme_color: "#090713",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }
    ]
  };
}
