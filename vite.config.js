import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        details: resolve(__dirname, "details.html"),
        venue: resolve(__dirname, "venue.html"),
        timeline: resolve(__dirname, "timeline.html"),
        rsvp: resolve(__dirname, "rsvp.html"),
        faq: resolve(__dirname, "faq.html")
      }
    }
  }
});
