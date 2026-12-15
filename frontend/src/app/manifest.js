export const dynamic = "force-static";

export default function manifest() {
  return {
    name: "PramIQ Technologies",
    short_name: "PramIQ",
    description:
      "AI-enabled inspection products and decision support systems for critical physical infrastructure.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#1C3FA0",
    icons: [
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
