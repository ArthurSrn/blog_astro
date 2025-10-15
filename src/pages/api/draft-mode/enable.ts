// ./src/pages/api/draft-mode/enable.ts
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ cookies }) => {
  // cookies nécessaires à la session de preview
  cookies.set("__prerender_bypass", "1", {
    path: "/",
    sameSite: "none",
    secure: true,
    httpOnly: false,
  });
  cookies.set("__next_preview_data", "1", {
    path: "/",
    sameSite: "none",
    secure: true,
    httpOnly: false,
  });

  return new Response("Preview session started", { status: 200 });
};
