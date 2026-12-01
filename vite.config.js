// Vite configuration file
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react"; // lets Vite understand JSX / React
import tailwindcss from "@tailwindcss/vite"; // connects Tailwind CSS to Vite

export default defineConfig({
  // Plugins run during dev and build
  plugins: [react(), tailwindcss()],
});
