import { promises as fs } from "fs";
import path from "path";

export type GarmentRecord = { id: string; name: string; brand: string; image: string; prompt: string; type: string };
export type Settings = { apiKey?: string; brands: string[]; garments: GarmentRecord[]; homeUploadEnabled: boolean };

const store = path.join(process.cwd(), "data", "settings.json");
export const defaultGarments: GarmentRecord[] = [
  { id: "denim", brand: "Atelier", name: "靛蓝牛仔外套", type: "夹克", image: "/garments/denim-jacket.png", prompt: "Substitute the current top with a classic indigo blue denim jacket with brass buttons, chest pockets, structured seams and a relaxed fit" },
  { id: "red", brand: "Atelier", name: "莓果红卫衣", type: "上衣", image: "/garments/red-hoodie.png", prompt: "Substitute the current top with a berry red oversized cotton hoodie with a kangaroo pocket, drawstrings and a relaxed casual fit" },
  { id: "cream", brand: "Atelier", name: "奶油针织开衫", type: "针织", image: "/garments/cream-cardigan.png", prompt: "Substitute the current top with a soft cream cable knit cardigan with a V neck, pearl buttons and a comfortable relaxed fit" },
];
const fallback: Settings = { brands: [], garments: [], homeUploadEnabled: true };
export async function readSettings(): Promise<Settings> { try { const saved = { ...fallback, ...JSON.parse(await fs.readFile(store, "utf8")) } as Settings; const garments = saved.garments.filter((garment) => !["denim", "red", "cream"].includes(garment.id)).map((garment) => ({ ...garment, image: garment.image.replace(/\.svg$/, ".png") })); const brands = saved.brands.filter((brand) => brand !== "Atelier" || garments.some((garment) => garment.brand === brand)); return { ...saved, brands, garments }; } catch { return fallback; } }
export async function writeSettings(next: Settings) { await fs.mkdir(path.dirname(store), { recursive: true }); await fs.writeFile(store, JSON.stringify(next, null, 2), { mode: 0o600 }); }
