export const CATEGORIES = ["Accessories", "Bag", "Clothing", "Shoes"] as const;
export type Category = (typeof CATEGORIES)[number];
export type Gender = "Men" | "Women" | "Unisex";

export type Product = {
  slug: string;
  brand: "Nike" | "Adidas";
  name: string;
  category: Category;
  /** Sub-category shown under the category list, e.g. "Sneakers", "Caps". */
  type: string;
  gender: Gender;
  price: number;
  colors: string[];
  image: string;
  description: string;
  details: string[];
};

/*
 * PLACEHOLDER IMAGERY — product photos hot-linked from nike.com and adidas.com
 * for local prototyping only. They are copyrighted by Nike / adidas: replace
 * them with images you are licensed to use (e.g. retailer/partner assets)
 * before this site goes public.
 */
const nike = (path: string) => `https://static.nike.com/a/images/t_default/${path}`;
const adidas = (path: string) => `https://assets.adidas.com/images/w_1000,f_auto,q_auto/${path}`;

export const products: Product[] = [
  // ───────────── Shoes · Sneakers
  {
    slug: "nike-dunk-low-retro",
    brand: "Nike",
    name: "Dunk Low Retro",
    category: "Shoes",
    type: "Sneakers",
    gender: "Men",
    price: 115,
    colors: ["#d8d8d8", "#c8302c"],
    image: nike("6a8f72c9-1766-4e89-b7f9-c6876c254c2e/NIKE+DUNK+LOW+RETRO.png"),
    description:
      "Created for the hardwood but taken to the streets, the '80s basketball icon returns with crisp overlays and original team colours.",
    details: ["Leather upper", "Foam midsole", "Padded low-cut collar", "Rubber outsole with pivot circle"],
  },
  {
    slug: "nike-air-max-90",
    brand: "Nike",
    name: "Air Max 90",
    category: "Shoes",
    type: "Sneakers",
    gender: "Men",
    price: 135,
    colors: ["#f2f2f2", "#e0393e"],
    image: nike("4b61a465-7cc3-434d-a29b-54fff8db0d42/AIR+MAX+90.png"),
    description:
      "Nothing as fly, nothing as comfortable, nothing as proven. The Air Max 90 stays true to its OG running roots with the iconic waffle sole and visible Air.",
    details: ["Leather and textile upper", "Visible Max Air unit", "Waffle rubber outsole", "Padded collar"],
  },
  {
    slug: "nike-air-max-95-big-bubble",
    brand: "Nike",
    name: "Air Max 95 Big Bubble",
    category: "Shoes",
    type: "Sneakers",
    gender: "Men",
    price: 172,
    colors: ["#7a5a3c", "#2aa3a3"],
    image: nike("753345d9-1b15-49c9-ab4d-8c55fcfe31f6/NIKE+AIR+MAX+95+BIG+BUBBLE+QS.png"),
    description:
      "The '95 layers return in earthy browns with a teal pop, sitting on a bigger, bolder Air bubble at the heel.",
    details: ["Layered suede and mesh upper", "Big Bubble Max Air", "Gradient side panels", "Rubber outsole"],
  },
  {
    slug: "nike-zoom-vomero-5",
    brand: "Nike",
    name: "Zoom Vomero 5",
    category: "Shoes",
    type: "Sneakers",
    gender: "Men",
    price: 170,
    colors: ["#bfc3c6", "#1d1d1d"],
    image: nike("a00508c6-0732-4b7f-8093-6b998056711f/NIKE+ZOOM+VOMERO+5.png"),
    description:
      "A 2000s runner rebuilt for the street: breathable mesh, synthetic overlays and Zoom Air cushioning that feels as good as it looks.",
    details: ["Mesh and synthetic upper", "Zoom Air unit", "Cushlon foam", "Rubber outsole"],
  },
  {
    slug: "nike-shox-r4",
    brand: "Nike",
    name: "Shox R4",
    category: "Shoes",
    type: "Sneakers",
    gender: "Men",
    price: 155,
    colors: ["#a3161d", "#5c0b10"],
    image: nike("94070a87-c794-45cf-9ffd-70b134b8d351/NIKE+SHOX+R4.png"),
    description: "The iconic Shox columns return in a full tonal red. Responsive, springy and unmistakably 2000s.",
    details: ["Synthetic leather upper", "Nike Shox columns", "Foam midsole", "Rubber outsole"],
  },
  {
    slug: "adidas-samba-og",
    brand: "Adidas",
    name: "Samba OG Shoes",
    category: "Shoes",
    type: "Sneakers",
    gender: "Unisex",
    price: 100,
    colors: ["#f4f4f1", "#111111"],
    image: adidas("9b983d5bc09a4d4aba39a8bf011869ba_9366/Samba_OG_Shoes_White_B75806_00_plp_standard.jpg"),
    description:
      "Born on the pitch, the Samba is a timeless icon of street style. Soft leather, suede T-toe and a gum rubber sole.",
    details: ["Leather upper", "Suede T-toe overlay", "Synthetic lining", "Gum rubber outsole"],
  },
  {
    slug: "adidas-handball-spezial",
    brand: "Adidas",
    name: "Handball Spezial Shoes",
    category: "Shoes",
    type: "Sneakers",
    gender: "Unisex",
    price: 110,
    colors: ["#6b4a33", "#e9dfcf"],
    image: adidas("349ec8b3dbb84fc382bdd9bea4c316a3_9366/Handball_Spezial_Shoes_Brown_KK1153_00_plp_standard.jpg"),
    description:
      "Originally made for indoor handball in the '70s, the Spezial pairs a soft suede upper with a grippy gum sole.",
    details: ["Suede upper", "Leather lining", "Gum rubber outsole", "Lace closure"],
  },
  {
    slug: "adidas-gazelle-indoor",
    brand: "Adidas",
    name: "Gazelle Indoor Shoes",
    category: "Shoes",
    type: "Sneakers",
    gender: "Unisex",
    price: 120,
    colors: ["#1f6b45", "#e9e4d6"],
    image: adidas("7da0b76eae8f4e829f79d3b0c4fae408_9366/Gazelle_Indoor_Shoes_Green_JI2062_00_plp_standard.jpg"),
    description: "A '70s indoor classic in rich green suede with cream stripes and a translucent gum sole.",
    details: ["Suede upper", "Leather 3-Stripes", "Translucent gum outsole", "Textile lining"],
  },
  {
    slug: "adidas-campus-00s",
    brand: "Adidas",
    name: "Campus 00s Shoes",
    category: "Shoes",
    type: "Sneakers",
    gender: "Unisex",
    price: 90,
    colors: ["#8d8d8d", "#f2f2f2"],
    image: adidas("b562097cb5f34542af86af500104b3cc_9366/Campus_00s_Shoes_Grey_HQ8707_00_plp_standard.jpg"),
    description: "Skate-era proportions meet the court classic: thick laces, a padded tongue and plush grey suede.",
    details: ["Suede upper", "Padded tongue", "Rubber cupsole", "Textile lining"],
  },
  {
    slug: "nike-dunk-low-women",
    brand: "Nike",
    name: "Dunk Low (Women's)",
    category: "Shoes",
    type: "Sneakers",
    gender: "Women",
    price: 115,
    colors: ["#2f7a4b", "#c8302c", "#f4f4f1"],
    image: nike("7a2081c8-d532-433e-9ce2-c670418ac422/W+NIKE+DUNK+LOW.png"),
    description: "The court classic in a festive green, white and red colourway with crisp leather overlays.",
    details: ["Leather upper", "Foam midsole", "Padded low-cut collar", "Rubber outsole"],
  },
  {
    slug: "nike-air-force-1-velvet",
    brand: "Nike",
    name: "Air Force 1 '07 SE Velvet",
    category: "Shoes",
    type: "Sneakers",
    gender: "Women",
    price: 125,
    colors: ["#e6dccb", "#f4f1ea"],
    image: nike("d41e9f22-efad-4f57-be61-93058f0ea836/W+AIR+FORCE+1+%2707+SE+VELVET.png"),
    description: "The b-ball original in soft, tonal velvet — a winter take on the low-top everyone knows.",
    details: ["Velvet upper", "Nike Air cushioning", "Perforated toe box", "Rubber cupsole"],
  },

  // ───────────── Shoes · Running
  {
    slug: "nike-vomero-18",
    brand: "Nike",
    name: "Vomero 18",
    category: "Shoes",
    type: "Running",
    gender: "Men",
    price: 125,
    colors: ["#ece9df", "#1d1d1d"],
    image: nike("14a27a5c-33ef-4f9e-bff8-5f7111ddb8fd/NIKE+VOMERO+18.png"),
    description: "Max cushioning for daily miles: a tall ZoomX and ReactX stack that stays soft from the first step.",
    details: ["Engineered mesh upper", "ZoomX + ReactX foam", "Waffle-inspired rubber outsole", "Padded heel"],
  },
  {
    slug: "nike-pegasus-42",
    brand: "Nike",
    name: "Pegasus 42",
    category: "Shoes",
    type: "Running",
    gender: "Men",
    price: 117,
    colors: ["#9fb4c7", "#2b2f36"],
    image: nike("9cb00b1a-bd21-4da1-a6b8-1b5968a83466/AIR+ZOOM+PEGASUS+42.png"),
    description: "The workhorse with wings: responsive, reliable and ready for any run on the plan.",
    details: ["Breathable mesh upper", "Air Zoom units", "ReactX foam", "Rubber outsole"],
  },
  {
    slug: "nike-alphafly-4",
    brand: "Nike",
    name: "Alphafly 4",
    category: "Shoes",
    type: "Running",
    gender: "Men",
    price: 280,
    colors: ["#ff4a1c", "#1d1d1d"],
    image: nike("7abad782-87f0-479a-91d3-ee01e94e5682/AIR+ZOOM+ALPHAFLY+NEXT%25+4.png"),
    description: "Built for race day: ZoomX foam, a full-length carbon plate and forefoot Air Zoom pods.",
    details: ["Atomknit upper", "Full-length carbon plate", "ZoomX foam", "Forefoot Air Zoom units"],
  },

  // ───────────── Shoes · Slides
  {
    slug: "nike-burrow",
    brand: "Nike",
    name: "Burrow",
    category: "Shoes",
    type: "Slides",
    gender: "Men",
    price: 65,
    colors: ["#5a3b2a"],
    image: nike("288b10f9-0e85-48eb-a74e-38a2ba3ec5c4/NIKE+BURROW+SE+NA.png"),
    description: "A cosy, plush slipper with a soft foam footbed — made for lazy mornings and quick errands.",
    details: ["Faux-fur upper", "Soft foam footbed", "Durable rubber outsole", "Slip-on design"],
  },
  {
    slug: "nike-calm-elevation",
    brand: "Nike",
    name: "Calm Elevation",
    category: "Shoes",
    type: "Slides",
    gender: "Women",
    price: 65,
    colors: ["#1d1d1d"],
    image: nike("07a33ebc-3ddf-47af-bb40-c778b6297293/WMNS+NK+CALM+ELEVATION+NA.png"),
    description: "The minimalist Calm slide on a raised platform sole, moulded from a single piece of soft foam.",
    details: ["One-piece foam construction", "Platform sole", "Textured footbed", "Water-friendly"],
  },
  {
    slug: "nike-calm-2",
    brand: "Nike",
    name: "Calm 2.0",
    category: "Shoes",
    type: "Slides",
    gender: "Women",
    price: 42,
    colors: ["#cdbb93"],
    image: nike("8c34c0da-4461-4c91-b632-d37532763f13/W+NIKE+CALM+SLIDE+2.0.png"),
    description: "A soft, seamless slide with a contoured footbed — poolside, beach or the walk to the café.",
    details: ["One-piece foam construction", "Contoured footbed", "Textured outsole", "Water-friendly"],
  },

  // ───────────── Clothing
  {
    slug: "adidas-beckenbauer-track-top-olive",
    brand: "Adidas",
    name: "Beckenbauer Track Top",
    category: "Clothing",
    type: "Jackets",
    gender: "Men",
    price: 75,
    colors: ["#4b5131", "#d9d2bd"],
    image: adidas("17b52648d86548558d0ab15f3024b51c_9366/Beckenbauer_Track_Top_Green_KU0621_01_laydown.jpg"),
    description: "The tricot track top named after a football legend, in deep olive with contrast 3-Stripes.",
    details: ["Regular fit", "Full zip with stand-up collar", "Recycled polyester tricot", "Ribbed cuffs and hem"],
  },
  {
    slug: "adidas-beckenbauer-track-top-black",
    brand: "Adidas",
    name: "Beckenbauer Track Top",
    category: "Clothing",
    type: "Jackets",
    gender: "Men",
    price: 60,
    colors: ["#111111", "#ffffff"],
    image: adidas("b5055fb3b7404a4788a9402e764359e3_9366/Beckenbauer_Track_Top_Black_KE3527_01_laydown.jpg"),
    description: "Black and white, sharp and sporty — the archive track top that goes with everything.",
    details: ["Regular fit", "Full zip with stand-up collar", "Recycled polyester tricot", "Front zip pockets"],
  },
  {
    slug: "adidas-trefoil-loose-hoodie",
    brand: "Adidas",
    name: "Trefoil Essentials Loose Hoodie",
    category: "Clothing",
    type: "Hoodies",
    gender: "Unisex",
    price: 70,
    colors: ["#6f8aa6"],
    image: adidas(
      "6c600f8a724c401aa5c2c793b218854e_9366/Trefoil_Essentials_Loose_Fleece_Hoodie_Printed_Denim_Multi_KU0197_01_laydown.jpg",
    ),
    description: "A loose, heavyweight fleece hoodie printed to look like washed denim, finished with a small Trefoil.",
    details: ["Loose fit", "Cotton-blend fleece", "Kangaroo pocket", "Drawcord hood"],
  },
  {
    slug: "adidas-adicolor-track-pant",
    brand: "Adidas",
    name: "Adicolor SST Twill Track Pant",
    category: "Clothing",
    type: "Pants",
    gender: "Men",
    price: 75,
    colors: ["#4a3326"],
    image: adidas(
      "029b179811774f289e66a30905d8bb37_9366/ADICOLOR_SST_COTTON_TWILL_TRACK_PANT_Brown_LI0270_01_laydown.jpg",
    ),
    description: "The Superstar track pant reworked in cotton twill, tonal dark brown from waist to cuff.",
    details: ["Regular fit", "Cotton twill", "Elastic waist with drawcord", "Side pockets"],
  },

  // ───────────── Bag
  {
    slug: "adidas-patent-trefoil-crossbody",
    brand: "Adidas",
    name: "Patent Trefoil Crossbody Bag",
    category: "Bag",
    type: "Crossbody",
    gender: "Women",
    price: 50,
    colors: ["#5b3a29", "#ffffff"],
    image: adidas("9561b2ef6d64489db484ed1b37b78b5f_9366/Patent_Trefoil_Crossbody_Bag_Brown_KM9773_01_00_standard.jpg"),
    description: "A glossy patent crossbody with an adjustable strap and a contrast Trefoil.",
    details: ["Patent finish", "Adjustable strap", "Zip closure", "Interior slip pocket"],
  },
  {
    slug: "adidas-mini-bowling-bag",
    brand: "Adidas",
    name: "Adicolor Mini Bowling Bag",
    category: "Bag",
    type: "Shoulder",
    gender: "Unisex",
    price: 48,
    colors: ["#4a3326"],
    image: adidas("d2ddf0c0ac8f44a298648641feec34f8_9366/Adicolor_Mini_Bowling_Bag_Brown_LC8257_01_00_standard.jpg"),
    description: "Retro bowling-bag shape, shrunk down. Carry it by the handles or on the detachable strap.",
    details: ["Top handles", "Detachable shoulder strap", "Two-way zip", "Embroidered logo"],
  },
  {
    slug: "nike-brasilia-duffel",
    brand: "Nike",
    name: "Brasilia Duffel (60L)",
    category: "Bag",
    type: "Duffels",
    gender: "Unisex",
    price: 38,
    colors: ["#d81f26"],
    image: nike("ce10609c-bed0-4467-b417-1cfe38aa4382/NK+BRSLA+M+DUFF+-+X.png"),
    description: "A roomy training duffel with a ventilated shoe compartment and a padded shoulder strap.",
    details: ["60L capacity", "Ventilated shoe pocket", "Water-resistant base", "Padded strap"],
  },
  {
    slug: "nike-brasilia-backpack",
    brand: "Nike",
    name: "Brasilia Backpack (30L)",
    category: "Bag",
    type: "Backpacks",
    gender: "Unisex",
    price: 51,
    colors: ["#d81f26"],
    image: nike("ddfce2bd-c930-4827-8fdc-67771ac249b4/NK+BRSLA+XL+BKPK+-+X.png"),
    description: "An extra-large training backpack with plenty of pockets to keep your kit organised.",
    details: ["30L capacity", "Padded laptop sleeve", "Side water-bottle pockets", "Adjustable straps"],
  },

  // ───────────── Accessories
  {
    slug: "adidas-canvas-5-panel-cap",
    brand: "Adidas",
    name: "Canvas 5 Panel Cap",
    category: "Accessories",
    type: "Caps",
    gender: "Unisex",
    price: 20,
    colors: ["#6a4a35", "#c58b5a"],
    image: adidas("fdf5115697154b509ea3d588fa20ac91_9366/CANVAS_5_PANEL_CAP_Brown_KW6877_01_00_standard.jpg"),
    description: "A washed-canvas five-panel with a flat brim and an adjustable back strap.",
    details: ["Cotton canvas", "Five-panel build", "Adjustable strap", "Embroidered logo"],
  },
  {
    slug: "adidas-crochet-baseball-cap",
    brand: "Adidas",
    name: "Crochet Baseball Cap",
    category: "Accessories",
    type: "Caps",
    gender: "Women",
    price: 35,
    colors: ["#f1ece0"],
    image: adidas("32ca839659c9496f8f6456e3b4f961e4_9366/Crochet_Baseball_Cap_White_LC6015_01_00_standard.jpg"),
    description: "A soft crochet-knit take on the classic baseball cap, in off white.",
    details: ["Crochet knit", "Curved brim", "Adjustable back", "Trefoil badge"],
  },
  {
    slug: "adidas-crochet-bucket-hat",
    brand: "Adidas",
    name: "Crochet Bucket Hat",
    category: "Accessories",
    type: "Hats",
    gender: "Women",
    price: 30,
    colors: ["#f1ece0"],
    image: adidas("6e94920c495342efa09c05669aa1c50d_9366/Crochet_Bucket_Hat_White_LC6021_01_00_standard.jpg"),
    description: "A handmade-look crochet bucket hat for sunny days and festival weekends.",
    details: ["Crochet knit", "Wide brim", "Unlined", "Trefoil badge"],
  },
  {
    slug: "adidas-tennis-crew-socks",
    brand: "Adidas",
    name: "Tennis Crew Socks",
    category: "Accessories",
    type: "Socks",
    gender: "Unisex",
    price: 18,
    colors: ["#ffffff", "#111111"],
    image: adidas(
      "e8added222eb4e26a864b0ff84d91b82_9366/TENNIS_CREW_SOCKS_CUSHIONED_1_PAIR_PACK_White_KA0075_01_01_00_standard.jpg",
    ),
    description: "Cushioned crew socks with a tennis-club stripe at the cuff.",
    details: ["Cushioned sole", "Arch support", "Ribbed cuff", "1 pair"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const price = (n: number) => `${n}$`;
export const productHref = (p: Product) => `/product/${p.slug}`;

/** Photos on a grey studio backdrop (not cut-outs) get lifted to white so they blend into the page. */
export const edgeClass = (p: Product) => (p.image.endsWith(".png") ? "" : "soft-edge");

/** Sub-categories present in a category, in catalogue order. */
export const typesOf = (category: string) => [
  ...new Set(products.filter((p) => p.category === category).map((p) => p.type)),
];

export function sizesFor(p: Product) {
  if (p.category === "Shoes")
    return p.gender === "Women" ? ["36", "37", "38", "39", "40", "41"] : ["39", "40", "41", "42", "43", "44", "45"];
  if (p.category === "Clothing") return ["XS", "S", "M", "L", "XL"];
  return ["One size"];
}

export type Filters = { c?: string; t?: string; g?: string; q?: string };

/** A search looks across every category; otherwise filter by category, type and gender. */
export function filterProducts({ c, t, g, q }: Filters) {
  const words = (q ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    if (g === "Men" && p.gender === "Women") return false;
    if (g === "Women" && p.gender === "Men") return false;
    if (words.length) {
      const hay = `${p.brand} ${p.name} ${p.category} ${p.type} ${p.gender}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    }
    if (p.category !== (c || "Shoes")) return false;
    return !t || p.type === t;
  });
}
