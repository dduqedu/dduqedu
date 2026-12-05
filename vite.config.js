import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// If you host on GitHub Pages under a repo name (user.github.io/my-repo),
// set base: "/my-repo/". For Netlify, Vercel, Cloudflare Pages or a custom domain, leave "/".
export default defineConfig({ base: "/", plugins: [react()] });
