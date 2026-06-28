export const tracks = [
  { title: "Midnight Drive", artist: "Echo Waves", album: "Neon Horizons", duration: 214, emoji: "🌙", color: "#1a1a2e" },
  { title: "Golden Hour", artist: "The Sunrays", album: "Warmth", duration: 187, emoji: "🌅", color: "#ff6b35" },
  { title: "Pixel Garden", artist: "Synthcraft", album: "Digital Bloom", duration: 242, emoji: "🌸", color: "#6c5ce7" },
  { title: "Ocean Floor", artist: "Deep Current", album: "Aquatic", duration: 198, emoji: "🌊", color: "#0984e3" },
  { title: "Copper Sky", artist: "Mesa Winds", album: "Terra", duration: 221, emoji: "🏜️", color: "#e17055" },
  { title: "Electric Rain", artist: "Storm Atlas", album: "Voltage", duration: 175, emoji: "⚡", color: "#2d3436" },
  { title: "Velvet Fog", artist: "Lune Soft", album: "Dusk Tapes", duration: 263, emoji: "🌫️", color: "#636e72" },
  { title: "Starfield", artist: "Cosmo Drive", album: "Infinite", duration: 309, emoji: "✨", color: "#2c003e" }
];

export const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

