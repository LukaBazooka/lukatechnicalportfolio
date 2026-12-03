export const profile = {
  name: "Luka Jovanovic",
  email: "lukaj03556@gmail.com" as string | null,
  github: "https://github.com/LukaBazooka" as string | null,
  linkedin: "https://www.linkedin.com/in/luka-jovanovic-ottawa/" as string | null,
  youtube: "https://youtube.com/@akulgamedev",
  x: null as string | null,
  instagram: null as string | null,
  resume: null as string | null,
};

export const projects = [
  { id: "cims", name: "Nevada Tours App", category: "PRODUCT ENGINEERING", description: "A GPS-guided app for Nevada’s Indigenous rock art. Built for Carleton Immersive Media Studio with Coherit; delivered for internal testing.", tags: ["React Native", "GPS", "Android & iOS"], asset: "Nevada Tours App", link: null as string | null },
  { id: "feed-him", name: "Feed Him", category: "INDEPENDENT PRODUCT", description: "My first commercial game for AkulDev Studios. Retro horror built in Unity, with 400K+ devlog views and thousands of pre-release Steam wishlists.", tags: ["Unity", "C#", "Product & marketing"], asset: "Feed Him gameplay", link: null as string | null },
];

export const workflow = [
  { title: "Capture", text: "Record gameplay" },
  { title: "Process", text: "Find & edit clips" },
  { title: "Caption", text: "Generate copy" },
  { title: "Publish", text: "Distribute content" },
];
