export const SITE = {
  name: "Chris Perardi",
  title: "Designer & Developer",
  description:
    "Portfolio showcasing work in design, development, and creative technology.",
} as const;

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Wolfram", to: "/wolfram" },
  { label: "Evermore", to: "/evermore" },
  { label: "Gallery", to: "/gallery" },
] as const;

export const GALLERY_ITEMS = [
  { id: 1, title: "Sunset", gradient: "from-orange-500 to-pink-600" },
  { id: 2, title: "Ocean", gradient: "from-cyan-500 to-blue-600" },
  { id: 3, title: "Forest", gradient: "from-green-500 to-emerald-700" },
  { id: 4, title: "Mountains", gradient: "from-slate-400 to-indigo-600" },
  { id: 5, title: "Desert", gradient: "from-amber-400 to-orange-600" },
  { id: 6, title: "Aurora", gradient: "from-violet-500 to-teal-400" },
  { id: 7, title: "Cityscape", gradient: "from-gray-500 to-zinc-800" },
  { id: 8, title: "Meadow", gradient: "from-lime-400 to-green-600" },
  { id: 9, title: "Twilight", gradient: "from-purple-600 to-rose-500" },
] as const;
