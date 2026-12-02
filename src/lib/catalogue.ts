/**
 * The product catalogue, taken from the stock catalogue PDF.
 * Photos are in public/images/catalogue; swap a file there to change a photo
 * without touching this list. Prices are in rupees.
 */

export type Kind =
  | "earrings"
  | "rings"
  | "bangles"
  | "bracelets"
  | "necklaces"
  | "footwear"
  | "bags";

export type CollectionId = "jewellery" | "ranisa" | "kala" | "urban" | "bags";

export type Product = {
  id: string;
  /** The stock code printed in the catalogue; bags have none. */
  code: string | null;
  name: string;
  price: number;
  kind: Kind;
  collection: CollectionId;
  colours?: string[];
  description?: string;
  images: {
    src: string;
    w: number;
    h: number;
    /** Average colour of the photo's edge, for the frame behind it. */ bg: string;
  }[];
};

export const COLLECTIONS: { id: CollectionId; title: string; blurb: string }[] =
  [
    {
      id: "jewellery",
      title: "Oxidised statement jewellery",
      blurb: "Silver-toned earrings, rings, hasli and long chains.",
    },
    {
      id: "ranisa",
      title: "Ranisa collection",
      blurb: "Festive jhuttis and heels, worked in zari, pearl and zardosi.",
    },
    {
      id: "kala",
      title: "Kala collection",
      blurb: "Everyday jhuttis in leather and thread.",
    },
    {
      id: "urban",
      title: "Urban Naari collection",
      blurb: "Slides, mesh jhuttis and tie ups for every day.",
    },
    {
      id: "bags",
      title: "Quilted bags and pouches",
      blurb: "Block-print quilting, made to carry.",
    },
  ];

export const PRODUCTS: Product[] = [
  {
    id: "mcb",
    code: "MCB",
    name: "Mini Chandbali",
    price: 299,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/mcb-v2.webp",
        w: 544,
        h: 544,
        bg: "#762236",
      },
    ],
  },
  {
    id: "der",
    code: "DER",
    name: "Drop Earrings",
    price: 349,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/der-v2.webp",
        w: 544,
        h: 544,
        bg: "#ab3e4b",
      },
    ],
  },
  {
    id: "dme",
    code: "DME",
    name: "Diamond Motif Earring",
    price: 499,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/dme-v2.webp",
        w: 544,
        h: 544,
        bg: "#832c3f",
      },
    ],
  },
  {
    id: "mds",
    code: "MDS",
    name: "Mini Drop Studs Blue",
    price: 299,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/mds-v2.webp",
        w: 544,
        h: 544,
        bg: "#953d49",
      },
    ],
  },
  {
    id: "pse",
    code: "PSE",
    name: "Peacock Silver Earrings",
    price: 449,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/pse-v2.webp",
        w: 544,
        h: 544,
        bg: "#8e3646",
      },
    ],
  },
  {
    id: "rme",
    code: "RME",
    name: "Ruby Moon Earring",
    price: 399,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/rme-v2.webp",
        w: 544,
        h: 544,
        bg: "#97364d",
      },
    ],
  },
  {
    id: "pmer",
    code: "PMER",
    name: "Padmam Motif Earrings",
    price: 499,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/pmer-v2.webp",
        w: 544,
        h: 544,
        bg: "#932d3e",
      },
    ],
  },
  {
    id: "pcr",
    code: "PCR",
    name: "Peacock Chakra Rings",
    price: 699,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/pcr-v2.webp",
        w: 544,
        h: 544,
        bg: "#9a2d3a",
      },
    ],
  },
  {
    id: "spd",
    code: "SPD",
    name: "Silver Polki Drops",
    price: 399,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/spd-v2.webp",
        w: 544,
        h: 544,
        bg: "#782236",
      },
    ],
  },
  {
    id: "plh",
    code: "PLH",
    name: "Peacock Loop Hanging",
    price: 599,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/plh-v2.webp",
        w: 544,
        h: 544,
        bg: "#a03746",
      },
    ],
  },
  {
    id: "seer",
    code: "SEER",
    name: "Stone Edge Earrings",
    price: 899,
    kind: "earrings",
    collection: "jewellery",
    colours: ["Black", "Mint green", "Rani pink", "Baby pink", "Yellow"],
    images: [
      {
        src: "/images/catalogue/seer-v2.webp",
        w: 544,
        h: 544,
        bg: "#9f3046",
      },
    ],
  },
  {
    id: "lbj",
    code: "LBJ",
    name: "Lotus Bada Jhumka",
    price: 699,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/lbj-v2.webp",
        w: 544,
        h: 544,
        bg: "#994e58",
      },
    ],
  },
  {
    id: "gcse",
    code: "GCSE",
    name: "Gold Cow Statement Earrings",
    price: 999,
    kind: "earrings",
    collection: "jewellery",
    colours: ["Red"],
    images: [
      {
        src: "/images/catalogue/gcse-v2.webp",
        w: 544,
        h: 544,
        bg: "#964a56",
      },
    ],
  },
  {
    id: "gscbs",
    code: "GSCBS",
    name: "Gold Silver Chandbali Statement Earrings",
    price: 999,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/gscbs-v2.webp",
        w: 544,
        h: 544,
        bg: "#8e3945",
      },
    ],
  },
  {
    id: "cbmj",
    code: "CBMJ",
    name: "Chandbali Mini Jhumkas",
    price: 599,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/cbmj-v2.webp",
        w: 544,
        h: 544,
        bg: "#8a2a3d",
      },
    ],
  },
  {
    id: "fpd",
    code: "FPD",
    name: "Floral Polki Drops",
    price: 499,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/fpd-v2.webp",
        w: 544,
        h: 544,
        bg: "#81293c",
      },
    ],
  },
  {
    id: "frh",
    code: "FRH",
    name: "Floral Ruby Hangings",
    price: 699,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/frh-v2.webp",
        w: 544,
        h: 544,
        bg: "#a03844",
      },
    ],
  },
  {
    id: "pj",
    code: "PJ",
    name: "Paisley Jhumkas",
    price: 699,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/pj-v2.webp",
        w: 544,
        h: 544,
        bg: "#8e2d3c",
      },
    ],
  },
  {
    id: "sk",
    code: "SK",
    name: "Silver Kada",
    price: 799,
    kind: "bangles",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/sk-v2.webp",
        w: 544,
        h: 544,
        bg: "#963239",
      },
    ],
  },
  {
    id: "ppfr",
    code: "PPFR",
    name: "Peacock Pearl Finger Ring",
    price: 499,
    kind: "rings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/ppfr-v2.webp",
        w: 544,
        h: 544,
        bg: "#ae353b",
      },
    ],
  },
  {
    id: "rsfr",
    code: "RSFR",
    name: "Ruby Statement Finger Ring",
    price: 499,
    kind: "rings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/rsfr-v2.webp",
        w: 544,
        h: 544,
        bg: "#c44151",
      },
    ],
  },
  {
    id: "pmafrb",
    code: "PMAFRB",
    name: "Peacock Mini Finger Ring",
    price: 299,
    kind: "rings",
    collection: "jewellery",
    colours: ["Pink", "Blue"],
    images: [
      {
        src: "/images/catalogue/pmafrb-v2.webp",
        w: 544,
        h: 544,
        bg: "#9c565c",
      },
    ],
  },
  {
    id: "soh",
    code: "SOH",
    name: "Silver Owl Hangings",
    price: 399,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/soh-v2.webp",
        w: 544,
        h: 544,
        bg: "#9c2b35",
      },
    ],
  },
  {
    id: "rep",
    code: "REP",
    name: "Round Earpins",
    price: 299,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/rep-v2.webp",
        w: 544,
        h: 544,
        bg: "#8e3245",
      },
    ],
  },
  {
    id: "hmec",
    code: "HMEC",
    name: "Half Moon Earcuffs",
    price: 499,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/hmec-v2.webp",
        w: 544,
        h: 544,
        bg: "#bb3641",
      },
    ],
  },
  {
    id: "rblse",
    code: "RBLSE",
    name: "Royal Blue Long Stone Earrings",
    price: 599,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/rblse-v2.webp",
        w: 544,
        h: 544,
        bg: "#873240",
      },
    ],
  },
  {
    id: "sdhe",
    code: "SDHE",
    name: "Silver Drop Handmade Earrings",
    price: 499,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/sdhe-v2.webp",
        w: 544,
        h: 544,
        bg: "#9a3646",
      },
    ],
  },
  {
    id: "elmeg",
    code: "ELMEG",
    name: "Enamel Leaf Motif Earrings",
    price: 649,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/elmeg-v2.webp",
        w: 544,
        h: 544,
        bg: "#953a46",
      },
    ],
  },
  {
    id: "elmer",
    code: "ELMER",
    name: "Floral Polki Drops",
    price: 649,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/elmer-v2.webp",
        w: 544,
        h: 544,
        bg: "#a93c46",
      },
    ],
  },
  {
    id: "bpec",
    code: "BPEC",
    name: "Baby Pink Ear Chains",
    price: 699,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/bpec-v2.webp",
        w: 544,
        h: 544,
        bg: "#a03941",
      },
    ],
  },
  {
    id: "peseb",
    code: "PESEB",
    name: "Peacock Enamel Stud Earrings",
    price: 599,
    kind: "earrings",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/peseb-v2.webp",
        w: 544,
        h: 544,
        bg: "#9d5862",
      },
    ],
  },
  {
    id: "pshb",
    code: "PSHB",
    name: "Pink Stone Handmade Bracelet",
    price: 399,
    kind: "bracelets",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/pshb-v2.webp",
        w: 544,
        h: 544,
        bg: "#925f51",
      },
    ],
  },
  {
    id: "mgsb",
    code: "MGSB",
    name: "Mint Green Stone Bracelet",
    price: 399,
    kind: "bracelets",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/mgsb-v2.webp",
        w: 544,
        h: 544,
        bg: "#9a726f",
      },
    ],
  },
  {
    id: "hpph",
    code: "HPPH",
    name: "Handpainted Pink Hasli",
    price: 799,
    kind: "necklaces",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/hpph-v2.webp",
        w: 800,
        h: 1171,
        bg: "#962f39",
      },
    ],
  },
  {
    id: "lmh",
    code: "LMH",
    name: "Leaf Motif Hasli",
    price: 599,
    kind: "necklaces",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/lmh-v2.webp",
        w: 800,
        h: 1147,
        bg: "#9e3039",
      },
    ],
  },
  {
    id: "melce",
    code: "MELCE",
    name: "Mint Elephant Long Chain with Earrings",
    price: 1899,
    kind: "necklaces",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/melce-v2.webp",
        w: 800,
        h: 1143,
        bg: "#972c34",
      },
    ],
  },
  {
    id: "gpher",
    code: "GPHER",
    name: "Ganesh Pendant Hasli with Earrings",
    price: 1999,
    kind: "necklaces",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/gpher-v2.webp",
        w: 800,
        h: 1147,
        bg: "#972f3a",
      },
    ],
  },
  {
    id: "beslc",
    code: "BESLC",
    name: "Black Enamel Statement Long Chain",
    price: 999,
    kind: "necklaces",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/beslc-v2.webp",
        w: 800,
        h: 1138,
        bg: "#6e4f49",
      },
    ],
  },
  {
    id: "mslc",
    code: "MSLC",
    name: "Mini Statement Long Chain",
    price: 499,
    kind: "necklaces",
    collection: "jewellery",
    images: [
      {
        src: "/images/catalogue/mslc-v2.webp",
        w: 800,
        h: 1048,
        bg: "#972c23",
      },
    ],
  },
  {
    id: "pbmh01",
    code: "PBMH01",
    name: "Pearl Beadwork Mule Heels",
    price: 2999,
    kind: "footwear",
    collection: "ranisa",
    description:
      "Handcrafted beadwork and pearl embellishment, with buttis on the block heel. Elegant, with ultimate comfort on the sole.",
    images: [
      {
        src: "/images/catalogue/pbmh01-v2.webp",
        w: 800,
        h: 894,
        bg: "#eacdb7",
      },
    ],
  },
  {
    id: "pbzj02",
    code: "PBZJ02",
    name: "Powder Blue Zardosi Jhuttis",
    price: 2499,
    kind: "footwear",
    collection: "ranisa",
    description:
      "Crafted with attention to detail, with paisley work that gives a sense of luxury and craftsmanship.",
    images: [
      {
        src: "/images/catalogue/pbzj02-v2.webp",
        w: 800,
        h: 881,
        bg: "#eacdb7",
      },
    ],
  },
  {
    id: "rlgzj03",
    code: "RLGZJ03",
    name: "Regal Leather Gold Zari Jhuttis",
    price: 2250,
    kind: "footwear",
    collection: "ranisa",
    description:
      "Closely knit gold zari work with intricate paisley-shaped karigari work on the sole. A festive edit.",
    images: [
      {
        src: "/images/catalogue/rlgzj03-v2.webp",
        w: 800,
        h: 945,
        bg: "#e9ccb6",
      },
    ],
  },
  {
    id: "bgpj04",
    code: "BGPJ04",
    name: "Brushed Gold Paisley Jhuttis",
    price: 1999,
    kind: "footwear",
    collection: "ranisa",
    description:
      "Closely knit gold zari work with intricate paisley-shaped karigari work on the sole, bringing a festive edit to this jhutti.",
    images: [
      {
        src: "/images/catalogue/bgpj04-v2.webp",
        w: 800,
        h: 1000,
        bg: "#e9ccb6",
      },
    ],
  },
  {
    id: "lypj05",
    code: "LYPJ05",
    name: "Lemon Yellow Payal Jhuttis",
    price: 1999,
    kind: "footwear",
    collection: "ranisa",
    description:
      "Floral embroidery in pastel undertones, with authentic payal-style embellishment on top. A contemporary take on the traditional jhutti.",
    images: [
      {
        src: "/images/catalogue/lypj05-v2.webp",
        w: 800,
        h: 1078,
        bg: "#eacdb7",
      },
    ],
  },
  {
    id: "pcj06",
    code: "PCJ06",
    name: "Parrot Cutwork Jhuttis",
    price: 1899,
    kind: "footwear",
    collection: "ranisa",
    description:
      "Inspired by the cutwork and patchwork of Rajasthani culture; the cutwork symbolises the arches of Jaipur. A perfect pair for contemporary styling.",
    images: [
      {
        src: "/images/catalogue/pcj06-v2.webp",
        w: 800,
        h: 1026,
        bg: "#ebcdb7",
      },
    ],
  },
  {
    id: "gtj07",
    code: "GTJ07",
    name: "Gold Threadwork Jhuttis",
    price: 1699,
    kind: "footwear",
    collection: "kala",
    description:
      "Finesse of handcrafted zari work with intricate floral motifs on the sole, and a subtle language of festive grandeur.",
    images: [
      {
        src: "/images/catalogue/gtj07-v2.webp",
        w: 800,
        h: 979,
        bg: "#edccaf",
      },
    ],
  },
  {
    id: "klj08",
    code: "KLJ08",
    name: "Khussa Leather Jhuttis",
    price: 1699,
    kind: "footwear",
    collection: "kala",
    description:
      "Leather cutwork jhuttis with silver zari work and a double-layered sole cushion for everyday comfort.",
    images: [
      {
        src: "/images/catalogue/klj08-v2.webp",
        w: 800,
        h: 1030,
        bg: "#efccb1",
      },
    ],
  },
  {
    id: "mgelsj09",
    code: "MGELSJ09",
    name: "Mint Green Embroidered Loafer Style Jhuttis",
    price: 1699,
    kind: "footwear",
    collection: "kala",
    description:
      "A modern pastel-themed loafer with a tan lining, double-layered sole for extra comfort, and soft embroidery.",
    images: [
      {
        src: "/images/catalogue/mgelsj09-v2.webp",
        w: 800,
        h: 1000,
        bg: "#edccb0",
      },
    ],
  },
  {
    id: "npts10",
    code: "NPTS10",
    name: "Nude Pink Thread Slides",
    price: 999,
    kind: "footwear",
    collection: "urban",
    description:
      "A hand-embroidered top slide in pastel and blush pink undertones. The whimsical slide, with a velvet sole and double-layered cushion for dreamy comfort.",
    images: [
      {
        src: "/images/catalogue/npts10-v2.webp",
        w: 800,
        h: 770,
        bg: "#e2c6af",
      },
    ],
  },
  {
    id: "sss11",
    code: "SSS11",
    name: "Sea Shell Slides",
    price: 999,
    kind: "footwear",
    collection: "urban",
    description:
      "A contemporary slide with sea shell embellishments, pearl beaded lining and a criss-cross design. Made for holiday wear.",
    images: [
      {
        src: "/images/catalogue/sss11-v2.webp",
        w: 800,
        h: 902,
        bg: "#e6c7b1",
      },
    ],
  },
  {
    id: "bpmj12",
    code: "BPMJ12",
    name: "Blush Pink Mesh Jhuttis",
    price: 899,
    kind: "footwear",
    collection: "urban",
    description:
      "A little pop of baby pink with mesh embroidery, lacework and sequin lining. Jaipuri jhutti that screams happy, with a very lively style.",
    images: [
      {
        src: "/images/catalogue/bpmj12-v2.webp",
        w: 800,
        h: 971,
        bg: "#ebcdb7",
      },
    ],
  },
  {
    id: "tdtubr13",
    code: "TDTUBR13",
    name: "Tie & Die Tie Ups - Blue & Red",
    price: 499,
    kind: "footwear",
    collection: "urban",
    description:
      "Made from block print and leheriya fabrics, these tie ups mix modern and traditional formats. The pair is completely washable and an easy-maintenance pair for your cabinet.",
    images: [
      {
        src: "/images/catalogue/tdtubr13-v2.webp",
        w: 800,
        h: 1054,
        bg: "#e9cdb7",
      },
      {
        src: "/images/catalogue/tdtubr13-2-v2.webp",
        w: 800,
        h: 800,
        bg: "#e9cab5",
      },
    ],
  },
  {
    id: "pouches",
    code: null,
    name: "Set of 3 Combos - Pouches",
    price: 899,
    kind: "bags",
    collection: "bags",
    description: "A set of three quilted block-print pouches.",
    images: [
      {
        src: "/images/catalogue/pouches-v2.webp",
        w: 800,
        h: 485,
        bg: "#977357",
      },
    ],
  },
  {
    id: "sling",
    code: null,
    name: "Block Print Sling Bag",
    price: 799,
    kind: "bags",
    collection: "bags",
    description: "A quilted sling bag in block print, with a ruffled strap.",
    images: [
      {
        src: "/images/catalogue/sling-v2.webp",
        w: 539,
        h: 952,
        bg: "#9f7a59",
      },
    ],
  },
  {
    id: "laptop",
    code: null,
    name: "Laptop Sleeve",
    price: 999,
    kind: "bags",
    collection: "bags",
    description: "A quilted block-print laptop sleeve with carry handles.",
    images: [
      {
        src: "/images/catalogue/laptop-v2.webp",
        w: 630,
        h: 771,
        bg: "#937358",
      },
    ],
  },
  {
    id: "quilted",
    code: null,
    name: '18" Quilted Bags',
    price: 1599,
    kind: "bags",
    collection: "bags",
    description: "Quilted tote bags in jungle prints, 18 inches.",
    images: [
      {
        src: "/images/catalogue/quilted-v2.webp",
        w: 730,
        h: 579,
        bg: "#a47e62",
      },
    ],
  },
];
