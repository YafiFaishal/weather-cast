# Pixelcast Weather App

A production-ready responsive web app (mobile-first, works as PWA) with a retro pixel-art aesthetic. Built with React 18, Vite, TypeScript, Tailwind CSS, Zustand, and React Query.

## Features
- 🎮 **Retro Aesthetic**: Pixel-art fonts, CSS box-shadow borders, scanlines, and animated pixel backgrounds.
- 🌤 **Live Weather**: Current and 5-day forecast powered by OpenWeatherMap.
- ✨ **CSS Animations**: Pure CSS pixel-art animated weather icons (no images/SVGs).
- 📍 **Geolocation**: City autocomplete search and browser GPS integration.
- 📱 **PWA Ready**: Installable on mobile devices with offline support.
- ⚡ **Modern Stack**: React 18, Zustand state management, and React Query caching.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the root directory based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Add your OpenWeatherMap API Key:
   ```env
   VITE_OWM_API_KEY=your_openweathermap_api_key_here
   ```
   *Get a free API key at [OpenWeatherMap](https://openweathermap.org/api).*

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## Deployment Steps (Vercel / Netlify)

1. Connect your GitHub repository to Vercel or Netlify.
2. Set the Framework Preset to **Vite**.
3. Set the Build Command to `npm run build` and the Output Directory to `dist`.
4. Add the `VITE_OWM_API_KEY` environment variable in the dashboard settings.
5. Deploy!

## Architecture Highlights
- **State Management**: `zustand` is used for global state (selected city, unit preference).
- **Data Fetching**: `react-query` is used for fetching, caching, and background refetching of OpenWeatherMap data.
- **Styling**: Tailwind CSS combined with custom CSS utility classes in `index.css` to handle complex pixel box-shadows and scanline effects.
