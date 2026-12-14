export type Post = {
  slug: string;
  title: string;
  date: string;
  tag: string;
  excerpt: string;
  body: string[];
  /** Products featured in the story (slugs from the catalog). */
  products: string[];
};

export const posts: Post[] = [
  {
    slug: "terrace-classics",
    title: "Terrace classics, rewound",
    date: "2026-12-08",
    tag: "Style",
    excerpt: "Why the Samba, Spezial and Gazelle never really left — and how to wear them this winter.",
    body: [
      "Low profile, gum sole, suede or leather: the indoor football shoe has become the default pair for half the city. The shape is slim enough for tailored trousers and tough enough for a wet commute.",
      "This season we are pairing them with a track top and wide twill pants — the colour story stays in browns, olives and off white so the stripes do the talking.",
      "Sizing tip: all three run close to true size. If you are between sizes, go down for the Samba and stay true for the Spezial.",
    ],
    products: ["adidas-samba-og", "adidas-handball-spezial", "adidas-gazelle-indoor", "adidas-beckenbauer-track-top-olive"],
  },
  {
    slug: "the-cushion-question",
    title: "The cushion question",
    date: "2026-11-24",
    tag: "Running",
    excerpt: "Vomero, Pegasus or Alphafly? A quick guide to picking the right amount of foam.",
    body: [
      "Daily easy miles want soft, durable foam: that is the Vomero. Tempo days and everything in between suit the Pegasus — the shoe most runners own at least once.",
      "Race day is a different sport. The Alphafly's carbon plate and forefoot Air pods reward a fast, forward stride — but you will feel it on a slow recovery jog.",
      "Rotate two pairs if you run more than four times a week: the foam recovers between runs and each pair lasts longer.",
    ],
    products: ["nike-vomero-18", "nike-pegasus-42", "nike-alphafly-4"],
  },
  {
    slug: "off-duty-kit",
    title: "The off-duty kit",
    date: "2026-11-10",
    tag: "Edit",
    excerpt: "Slides, a crochet cap and one good bag: the weekend uniform, sorted.",
    body: [
      "The weekend uniform is about removing decisions. One pair of slides that can handle a café run, a hat that hides the morning and a bag big enough for everything.",
      "We like the Calm slides for their one-piece foam — rinse them off and go — and a crochet cap for texture against plain cotton.",
      "Finish with the Brasilia duffel: it swallows a gym kit, a laptop and a towel without looking like luggage.",
    ],
    products: ["nike-calm-2", "adidas-crochet-baseball-cap", "nike-brasilia-duffel", "adidas-tennis-crew-socks"],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
