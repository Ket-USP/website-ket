export const computers: { id: string; name: string; coordinates: [number, number] | null; source: string }[] = [
  { id: "nighthawk", name: "IBM Nighthawk r2", coordinates: [-87.6, 41.8], source: "https://www.ibm.com/quantum/blog/nighthawk-r2" },
  { id: "willow", name: "Google Willow", coordinates: [-119.7, 34.4], source: "https://blog.google/innovation-and-ai/technology/research/google-willow-quantum-chip/" },
  { id: "zuchongzhi", name: "Zuchongzhi 3.0", coordinates: [117.2, 31.8], source: "https://english.cas.cn/head/202503/t20250305_903086.shtml" },
  { id: "helios", name: "Quantinuum Helios", coordinates: null, source: "https://www.quantinuum.com/news/quantinuum-unveils-helios-worlds-most-powerful-quantum-computer" },
  { id: "tempo", name: "IonQ Tempo", coordinates: null, source: "https://www.ionq.com/quantum-systems/tempo" },
  { id: "gemini", name: "QuEra Gemini", coordinates: [140.1, 36.1], source: "https://www.quera.com/hpc-centers" },
];
