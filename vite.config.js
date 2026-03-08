import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { viteMockServe } from "vite-plugin-mock"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    viteMockServe({
      mockPath: "mock",
      localEnabled: true
    })
  ],
  server: {
    port: 1001
  }
})