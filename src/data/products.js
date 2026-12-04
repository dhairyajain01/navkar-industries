export const WHATSAPP_NUMBER = "919001993582";

// Polite greeting / introduction message (no specific requirement).
export function buildWhatsAppGreetingLink() {
  const message = [
    "Dear Navkar Industries Team,",
    "",
    "Greetings of the day. I came across your website and would like to connect with you to know more about Navkar Industries and your range of industrial minerals.",
    "",
    "Thanks & Regards,",
    "Name: ",
    "Company: ",
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Builds a professionally formatted, ready-to-send WhatsApp message.
// Pass a product name to pre-fill the product line; otherwise it is left for the sender to complete.
export function buildWhatsAppLink(productName) {
  const message = [
    "Dear Navkar Industries Team,",
    "",
    "Greetings. I would like to discuss our requirement for industrial minerals and request your product details and commercial terms.",
    "",
    "*Requirement Details*",
    `Product: ${productName || ""}`,
    "Grade / Mesh Size: ",
    "Required Quantity (MT): ",
    "Delivery Location: ",
    "",
    "Kindly share the specifications, packaging options and applicable pricing at your earliest convenience.",
    "",
    "Thanks & Regards,",
    "Name: ",
    "Company: ",
    "Contact Number: ",
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const COMPANY_INFO = {
  name: "Navkar Industries",
  domain: "https://navkarindustries.co.in",
  groupFirms: [
    "Adinath Industries",
    "Navkar Industries",
    "Asmita Microns",
    "Arham Industries",
  ],
  tagline: "Industrial Minerals Manufacturer & Supplier",
  address: "185 J Block, Hiran Magri Sector-14, Goverdhan Vilas, Udaipur, Rajasthan - 313002",
  contact1Name: "Mr. Piyush Jain",
  phone: "+91 9001993582",
  contact2Name: "Mr. Rajesh Jain",
  phone2: "+91 9001993583",
  email: "navkarindustries08@gmail.com",
};

export const products = [
  {
    id: 1,
    name: "Soapstone Powder",
    slug: "soapstone-powder",
    seoTitle: "Soapstone Powder Manufacturer in Udaipur, Rajasthan & India | Navkar Industries",
    seoDescription: "Leading Soapstone Powder manufacturer and wholesale supplier in Udaipur, Rajasthan. High-whiteness industrial talc powder for ceramics, paints, paper, rubber & plastics across India.",
    h1: "Soapstone Powder Manufacturer & Wholesale Supplier in Udaipur, Rajasthan",
    roleLabel: "Manufactured & Supplied",
    form: "Fine Mineral Powder",
    primaryIndustries: "Ceramics, Paint, Paper, Rubber & Plastics",
    applicationsList: ["Ceramic Tiles & Sanitaryware", "Industrial Paints & Coatings", "Paper Sizing & Coating", "Rubber & Polymer Compounds", "Cosmetic & Industrial Fillers"],
    packaging: "Standard 25kg / 50kg HDPE Bags & Jumbo Bags",
    specNote: "Fineness & grade specifications provided upon request to match buyer process requirements.",
    shortDescription: "Fine industrial talc-bearing mineral powder for ceramics, paper and coating applications.",
    description: "Soapstone powder is a soft, naturally occurring mineral known for its high talc content and excellent whiteness. It is widely used across ceramics, paint, rubber, and paper industries for its smooth texture and chemical inertness. Our soapstone powder is processed at our own manufacturing facility to ensure consistent quality.",
    longDescription: [
      "Navkar Industries is an established Soapstone Powder manufacturer and wholesale supplier based in Udaipur, Rajasthan—one of India's primary talc and soapstone belts. Since 2009, our in-house milling and classification units have supplied finely ground soapstone powder tailored to industrial buyers across Rajasthan and pan-India.",
      "Known for lamellar particle structure, chemical inertness, low abrasion, and natural brightness, our soapstone powder improves opacity and suspension in paints, enhances firing performance in ceramic bodies, and acts as an effective reinforcing filler in rubber, polymer, and paper manufacturing.",
      "Every commercial batch undergoes in-process fineness and whiteness inspection at our Udaipur facility before dispatch in 25kg/50kg HDPE bags or 1 MT jumbo bags for full-truckload nationwide delivery."
    ],
    relatedSlugs: ["dolomite-powder", "calcite-powder", "quartz-powder"],
    faqs: [
      {
        q: "Does Navkar Industries manufacture Soapstone Powder at its own plant in Udaipur?",
        a: "Yes. Navkar Industries processes and grinds Soapstone Powder at our own manufacturing facility in Udaipur, Rajasthan, with in-process quality checks for consistent particle fineness."
      },
      {
        q: "What packaging and bulk supply options are available for Soapstone Powder?",
        a: "We supply Soapstone Powder in 25kg and 50kg HDPE bags as well as 1 MT jumbo bags for wholesale and industrial contract orders across India."
      },
      {
        q: "Can custom mesh grades be supplied for ceramics, paint, or plastic applications?",
        a: "Yes. Mesh size and whiteness parameters are matched to buyer technical requirements upon inquiry."
      }
    ],
    image: "/minerals/soapstone-powder.webp",
  },
  {
    id: 2,
    name: "Dolomite Powder",
    slug: "dolomite-powder",
    seoTitle: "Dolomite Powder Manufacturer in Udaipur, Rajasthan & India | Navkar Industries",
    seoDescription: "Reliable Dolomite Powder manufacturer and wholesale supplier in Udaipur, Rajasthan. Finely ground calcium magnesium carbonate powder for construction, glass, steel & agriculture across India.",
    h1: "Dolomite Powder Manufacturer & Wholesale Supplier in Udaipur, Rajasthan",
    roleLabel: "Manufactured & Supplied",
    form: "Finely Ground Carbonate Powder",
    primaryIndustries: "Construction, Agriculture, Steel, Glass & Ceramics",
    applicationsList: ["Wall Putty & Construction Mortars", "Glass & Ceramic Glazes", "Steel & Refractory Flux", "Agricultural Soil Conditioning", "Paints & Industrial Coatings"],
    packaging: "Standard 25kg / 50kg HDPE Bags & Bulk Dispatch",
    specNote: "Particle sizing and purity parameters available on request for specific industrial uses.",
    shortDescription: "High-quality calcium magnesium carbonate powder for construction, agriculture and steel industries.",
    description: "Dolomite powder is a double carbonate mineral composed of calcium and magnesium carbonate. It is used extensively in construction, agriculture as a soil conditioner, and in the steel and glass industries. We supply finely ground dolomite powder processed from quality raw material.",
    longDescription: [
      "As a dedicated Dolomite Powder manufacturer in Udaipur, Rajasthan, Navkar Industries processes high-grade natural dolomite into uniform fine powder for commercial and industrial buyers across India.",
      "Composed of calcium magnesium carbonate, our dolomite powder serves as a critical raw material in wall putty, paints, glass manufacturing, ceramic glazes, steel fluxing, and agricultural soil conditioning.",
      "With automated milling lines and high-volume dispatch capacity from Udaipur, we support both recurring industrial contracts and wholesale bulk truckload orders."
    ],
    relatedSlugs: ["dolomite-granules", "calcite-powder", "soapstone-powder"],
    faqs: [
      {
        q: "Which industries use Navkar Industries Dolomite Powder?",
        a: "Our Dolomite Powder is widely supplied to construction (wall putty & mortars), paints, glass, ceramics, steel, and agricultural soil conditioning buyers across India."
      },
      {
        q: "Do you supply Dolomite Powder in bulk wholesale quantities?",
        a: "Yes. We dispatch in 25kg/50kg HDPE bags as well as full-truckload bulk shipments from our Udaipur processing facility."
      },
      {
        q: "Are particle sizing details shared prior to bulk order?",
        a: "Yes, particle sizing and purity parameters are provided upon technical request to match your production formulation."
      }
    ],
    image: "/minerals/dolomite-powder.webp",
  },
  {
    id: 3,
    name: "Calcite Powder",
    slug: "calcite-powder",
    seoTitle: "Calcite Powder Manufacturer in Rajasthan & Supplier in Udaipur | Navkar Industries",
    seoDescription: "Calcite Powder manufacturer in Rajasthan and wholesale supplier in Udaipur, India. High-brightness calcium carbonate powder for paints, plastics, masterbatches, rubber & adhesives.",
    h1: "Calcite Powder Manufacturer in Rajasthan & Supplier in Udaipur, India",
    roleLabel: "Manufactured & Supplied",
    form: "High-Brightness Calcium Carbonate Powder",
    primaryIndustries: "Paints, Plastics, Masterbatches, Rubber & Adhesives",
    applicationsList: ["Architectural & Industrial Paints", "PVC Pipes & Plastic Masterbatches", "Rubber Compounds & Footwear", "Adhesives & Sealants", "Paper & Coating Fillers"],
    packaging: "Standard 25kg / 50kg HDPE Bags & Jumbo Bags",
    specNote: "Micronized grades and whiteness indices supplied per customer formulation standards.",
    shortDescription: "Premium calcium carbonate powder used in paints, plastics, rubber and paper manufacturing.",
    description: "Calcite powder is derived from naturally occurring calcium carbonate and is prized for its high brightness and fine particle size. It serves as an essential filler and extender in paints, adhesives, rubber compounds, and paper. Our calcite is processed for high whiteness and consistent fineness.",
    longDescription: [
      "Navkar Industries is a trusted Calcite Powder manufacturer in Rajasthan and supplier from Udaipur, serving leading paint, plastic, masterbatch, rubber, and adhesive manufacturers across India.",
      "Milled from high-purity natural calcium carbonate deposits, our calcite powder delivers high whiteness, controlled particle size distribution, and smooth dispersion—making it a cost-effective functional extender and brightness enhancer.",
      "We maintain strict batch-to-batch quality monitoring at our Udaipur plant and supply in 25kg/50kg HDPE bags or 1 MT jumbo bags nationwide."
    ],
    relatedSlugs: ["soapstone-powder", "dolomite-powder", "quartz-powder"],
    faqs: [
      {
        q: "What makes Navkar Industries Calcite Powder suitable for paints and plastics?",
        a: "Our calcite is selected for high natural brightness and processed for uniform particle size and smooth dispersion in paint emulsions, PVC, and polymer masterbatches."
      },
      {
        q: "Do you supply Calcite Powder outside Rajasthan?",
        a: "Yes. From Udaipur, we supply Pan-India via direct highway corridors to Gujarat, Maharashtra, Delhi-NCR, and other industrial hubs."
      },
      {
        q: "What packaging options are available for Calcite Powder?",
        a: "Standard 25kg/50kg HDPE bags and 1 MT jumbo bags are available for commercial dispatches."
      }
    ],
    image: "/minerals/calcite-powder.webp",
  },
  {
    id: 4,
    name: "Quartz Powder",
    slug: "quartz-powder",
    seoTitle: "Quartz Powder Manufacturer in Rajasthan & Supplier in Udaipur | Navkar Industries",
    seoDescription: "Quartz Powder manufacturer in Rajasthan & wholesale supplier in Udaipur, India. Finely milled silicon dioxide silica powder for glass, ceramics, refractories & coatings.",
    h1: "Quartz Powder Manufacturer in Rajasthan & Wholesale Supplier in India",
    roleLabel: "Manufactured & Supplied",
    form: "Finely Milled Silica Powder",
    primaryIndustries: "Glass, Ceramics, Refractories & Specialty Coatings",
    applicationsList: ["Ceramic Tiles & Sanitaryware", "Glass Manufacturing", "Refractories & Foundry", "Epoxy & Specialty Coatings", "Engineered Stone & Construction"],
    packaging: "Standard 25kg / 50kg Bags & Bulk Liners",
    specNote: "Custom grinding fineness available upon technical request.",
    shortDescription: "Finely ground silicon dioxide powder used in glass, ceramics and construction applications.",
    description: "Quartz powder is produced by grinding high-purity quartz rock into a fine white powder. It is a critical raw material in the manufacture of glass, ceramics, refractories, and specialty coatings. Our quartz powder is processed to meet industrial-grade requirements.",
    longDescription: [
      "Navkar Industries manufactures and supplies industrial-grade Quartz Powder from our Udaipur, Rajasthan processing plant to ceramic, glass, refractory, and coating manufacturers across India.",
      "Produced by milling high-purity natural quartz lumps into controlled fine silica powder, our product offers high thermal stability, hardness, and chemical resistance required in demanding industrial formulations.",
      "Custom grinding fineness and bulk packaging in 25kg/50kg bags or bulk liners are available to match plant feed requirements."
    ],
    relatedSlugs: ["quartz-granules", "black-silica-sand", "calcite-powder"],
    faqs: [
      {
        q: "Which sectors source Quartz Powder from Navkar Industries?",
        a: "Our primary buyers include ceramic tile manufacturers, glass producers, refractory units, and specialty industrial coating formulators across India."
      },
      {
        q: "Can you grind Quartz Powder to custom fineness?",
        a: "Yes, custom grinding fineness can be arranged upon technical request based on order volume."
      },
      {
        q: "Where is Quartz Powder dispatched from?",
        a: "All orders are processed and dispatched from our facility in Udaipur, Rajasthan."
      }
    ],
    image: "/minerals/quartz-powder.webp",
  },
  {
    id: 5,
    name: "Quartz Granules",
    slug: "quartz-granules",
    seoTitle: "Quartz Granules Manufacturer in Rajasthan & Wholesale Supplier in India | Navkar Industries",
    seoDescription: "Quartz Granules manufacturer in Rajasthan and wholesale supplier across India. Graded quartz silica particles for water filtration, foundry moulds, flooring & construction.",
    h1: "Quartz Granules Manufacturer in Rajasthan & Wholesale Supplier in India",
    roleLabel: "Manufactured & Supplied",
    form: "Graded Quartz Granules / Particles",
    primaryIndustries: "Water Filtration, Foundry Moulds, Floor Coatings & Construction",
    applicationsList: ["Industrial & Municipal Water Filtration", "Foundry Moulding & Casting", "Quartz Flooring & Epoxy Screeds", "Engineered Surfaces", "Construction Aggregates"],
    packaging: "Standard 50kg Bags & 1 MT Jumbo Bags",
    specNote: "Graded sieve fractions available to buyer technical requirements.",
    shortDescription: "Coarse-grade quartz particles for water filtration, foundry and construction uses.",
    description: "Quartz granules are coarser-grade quartz particles produced from natural quartz rock. They are used in water filtration systems, foundry applications, floor coatings and construction industry. Available in various particle sizes to suit different industrial requirements.",
    longDescription: [
      "Navkar Industries produces graded Quartz Granules in Rajasthan for water treatment plants, foundries, industrial flooring contractors, and construction material manufacturers throughout India.",
      "Crushed and screened from natural quartz deposits, our granules provide consistent particle sizing, high mechanical strength, and low impurity levels suited for filtration media beds and resin-bound surfaces.",
      "Available in standard 50kg HDPE bags and 1 MT jumbo bags for direct truckload dispatch from Udaipur."
    ],
    relatedSlugs: ["quartz-powder", "dolomite-granules", "black-silica-sand"],
    faqs: [
      {
        q: "Are Quartz Granules available in graded sieve sizes?",
        a: "Yes, we screen Quartz Granules into graded particle fractions tailored for water filtration, foundry, and flooring applications."
      },
      {
        q: "What is the standard packing for Quartz Granules?",
        a: "We pack Quartz Granules in 50kg bags and 1 MT jumbo bags for safe bulk transport."
      },
      {
        q: "Do you supply Quartz Granules nationwide?",
        a: "Yes, we arrange full-truckload and commercial freight dispatches from Udaipur to clients across India."
      }
    ],
    image: "/minerals/quartz-granules.webp",
  },
  {
    id: 6,
    name: "Grey Mineral",
    slug: "grey-mineral",
    seoTitle: "Grey Mineral Powder Manufacturer in Udaipur, Rajasthan & India | Navkar Industries",
    seoDescription: "Grey Mineral powder (grey mineral slate / industrial filler) manufacturer in Udaipur, Rajasthan and wholesale supplier across India for industrial binders and construction products.",
    h1: "Grey Mineral Manufacturer & Wholesale Supplier in Udaipur, Rajasthan",
    roleLabel: "Manufactured & Supplied",
    form: "Natural Grey-Tone Mineral Powder",
    primaryIndustries: "Industrial Fillers, Binding Agents & Construction Products",
    applicationsList: ["Industrial Fillers & Extenders", "Bitumen & Waterproofing Compounds", "Construction Binding Agents", "Coatings & Primers", "Specialty Industrial Formulations"],
    packaging: "Standard 50kg HDPE Bags & Customized Packaging",
    specNote: "Batch analysis reports provided with industrial supply orders.",
    shortDescription: "Naturally occurring grey-tone industrial mineral powder for a range of manufacturing applications.",
    description: "Grey mineral is a naturally occurring mineral with distinctive grey colouration, used as a raw material and filler in various industrial manufacturing processes. It offers good binding properties and is supplied in powder form processed at our facility.",
    longDescription: [
      "Navkar Industries manufactures and supplies natural Grey Mineral powder from our processing facility in Udaipur, Rajasthan for industrial filler, bitumen, waterproofing, and construction-product manufacturers across India.",
      "Selected for uniform grey colouration and reliable binding performance, our grey mineral powder is ground to consistent industrial grades and verified through pre-dispatch batch checks.",
      "We supply wholesale quantities in 50kg HDPE bags and customized industrial packaging with pan-India logistics support."
    ],
    relatedSlugs: ["black-mineral", "black-silica-sand", "dolomite-powder"],
    faqs: [
      {
        q: "What are the primary uses of Grey Mineral powder?",
        a: "It is used as an industrial filler and raw material in binding agents, waterproofing/bitumen products, and construction formulations."
      },
      {
        q: "Is Grey Mineral processed in-house by Navkar Industries?",
        a: "Yes, our Grey Mineral powder is processed and inspected at our Udaipur manufacturing unit."
      },
      {
        q: "Are batch details available with orders?",
        a: "Yes, batch analysis reports are provided alongside commercial industrial supply orders."
      }
    ],
    image: "/minerals/grey-mineral.webp",
  },
  {
    id: 7,
    name: "Black Mineral",
    slug: "black-mineral",
    seoTitle: "Black Mineral Powder Manufacturer in Udaipur, Rajasthan & India | Navkar Industries",
    seoDescription: "Black Mineral powder manufacturer in Udaipur, Rajasthan and wholesale supplier in India for industrial coatings, specialty manufacturing & dark mineral filler applications.",
    h1: "Black Mineral Manufacturer & Wholesale Supplier in Udaipur, Rajasthan",
    roleLabel: "Manufactured & Supplied",
    form: "Processed Black Mineral Powder",
    primaryIndustries: "Specialty Manufacturing, Industrial Coatings & Formulations",
    applicationsList: ["Industrial Dark Coatings", "Specialty Manufacturing Fillers", "Foundry & Metallurgical Additives", "Construction Pigmented Mixes", "Industrial Formulations"],
    packaging: "Standard 25kg / 50kg Bags",
    specNote: "Physical and technical details supplied per application evaluation.",
    shortDescription: "Fine black mineral powder for industrial and manufacturing applications.",
    description: "Black mineral is a dark-coloured industrial mineral processed into powder for use in manufacturing and industrial applications. Its distinct colouration and mineral properties make it suitable for specific industrial formulations and processes.",
    longDescription: [
      "Navkar Industries processes and supplies Black Mineral powder from Udaipur, Rajasthan to industrial manufacturers seeking consistent dark-toned mineral fillers and formulation additives across India.",
      "Milled under controlled conditions at our facility, our black mineral powder offers uniform particle sizing and reliable physical characteristics for specialty coatings and industrial mixes.",
      "Available in 25kg and 50kg bags for bulk commercial orders with pan-India freight coordination."
    ],
    relatedSlugs: ["grey-mineral", "black-silica-sand", "quartz-powder"],
    faqs: [
      {
        q: "Where is Black Mineral powder used?",
        a: "It is used in specialty industrial manufacturing, dark coatings, and formulations requiring a natural black mineral powder."
      },
      {
        q: "Can samples or physical specifications be evaluated before bulk ordering?",
        a: "Yes, physical and technical details are supplied upon inquiry for buyer application evaluation."
      },
      {
        q: "How is Black Mineral packed for dispatch?",
        a: "It is packed in standard 25kg and 50kg industrial bags suitable for long-distance transport."
      }
    ],
    image: "/minerals/black-mineral.webp",
  },
  {
    id: 8,
    name: "Black Silica Sand",
    slug: "black-silica-sand",
    seoTitle: "Black Silica Sand Supplier in Rajasthan & Wholesale Supplier in India | Navkar Industries",
    seoDescription: "Black Silica Sand wholesale supplier in Rajasthan and across India. Dark granular silica sand for foundry casting, abrasive blasting & construction aggregates from Udaipur.",
    h1: "Black Silica Sand Wholesale Supplier in Rajasthan & India",
    roleLabel: "Processed & Supplied",
    form: "Dark Granular Silica Sand",
    primaryIndustries: "Foundry Casting, Abrasive Blasting & Construction Aggregates",
    applicationsList: ["Foundry Moulding & Casting", "Abrasive Blasting Media", "Industrial Flooring & Aggregates", "Construction & Landscaping", "Filtration & Specialty Uses"],
    packaging: "Standard 50kg Bags & Bulk Truckload Dispatch",
    specNote: "Particle distribution curves provided upon commercial order or technical request.",
    shortDescription: "Silica-rich dark sand for foundry, construction and abrasive applications.",
    description: "Black silica sand is a naturally occurring dark-coloured sand with high silica content. It is used in foundry casting, construction, abrasive blasting and landscaping applications. We supply black silica sand processed from quality natural deposits.",
    longDescription: [
      "Navkar Industries is a reliable wholesale supplier of Black Silica Sand in Rajasthan and across India, sourcing and processing quality natural deposits from our Udaipur operations.",
      "With high silica content and angular dark grains, our black silica sand is well suited for foundry casting moulds, abrasive blasting, industrial aggregates, and specialized construction projects.",
      "We dispatch in 50kg HDPE bags as well as full-truckload bulk shipments to foundries and industrial buyers nationwide."
    ],
    relatedSlugs: ["quartz-granules", "black-mineral", "quartz-powder"],
    faqs: [
      {
        q: "What industries buy Black Silica Sand from Navkar Industries?",
        a: "Foundries, abrasive blasting contractors, and construction aggregate buyers across Rajasthan and India."
      },
      {
        q: "Do you provide particle size distribution details?",
        a: "Yes, particle distribution curves and grain-size details are shared upon commercial or technical request."
      },
      {
        q: "Is bulk truckload dispatch available?",
        a: "Yes, we supply both 50kg bagged orders and full truckload bulk dispatches from Udaipur."
      }
    ],
    image: "/minerals/black-silica-sand.webp",
  },
  {
    id: 9,
    name: "Dolomite Granules",
    slug: "dolomite-granules",
    seoTitle: "Dolomite Granules Manufacturer in Udaipur, Rajasthan & India | Navkar Industries",
    seoDescription: "Dolomite Granules manufacturer in Udaipur, Rajasthan and wholesale supplier across India. Coarse granular dolomite for agriculture soil treatment, flooring & construction.",
    h1: "Dolomite Granules Manufacturer & Wholesale Supplier in Rajasthan & India",
    roleLabel: "Manufactured & Supplied",
    form: "Granular Dolomite Particles",
    primaryIndustries: "Agricultural Conditioning, Construction Aggregates & Flooring",
    applicationsList: ["Agricultural Soil Treatment & Fertilizers", "Terrazzo & Construction Aggregates", "Industrial Furnace & Fluxing", "Flooring & Landscaping Chips", "Chemical & Mineral Processing"],
    packaging: "Standard 50kg Bags & Jumbo Bags",
    specNote: "Custom granule sizing supplied for commercial farming & building contracts.",
    shortDescription: "Coarser-grade dolomite particles for construction, agricultural and industrial use.",
    description: "Dolomite granules are a coarser form of processed dolomite, used in construction aggregates, agricultural soil treatment and industrial processes where larger particle size is required. Supplied in consistent grades from our manufacturing unit.",
    longDescription: [
      "Navkar Industries manufactures and supplies graded Dolomite Granules from our Udaipur, Rajasthan unit for agricultural input formulators, construction aggregate buyers, and industrial plants across India.",
      "Produced by crushing and screening quality dolomite stone, our granules offer consistent mesh sizing where coarser calcium magnesium carbonate particles are required.",
      "Available in 50kg bags and 1 MT jumbo bags for wholesale and contract supply nationwide."
    ],
    relatedSlugs: ["dolomite-powder", "quartz-granules", "calcite-powder"],
    faqs: [
      {
        q: "How are Dolomite Granules different from Dolomite Powder?",
        a: "Dolomite Granules are coarser, screened particles suited for agriculture, flooring aggregates, and bulk industrial processes, whereas Dolomite Powder is finely milled."
      },
      {
        q: "Can custom granule sizes be ordered?",
        a: "Yes, custom granule sizing is supplied for commercial agricultural and building contracts."
      },
      {
        q: "What packaging is used for Dolomite Granules?",
        a: "Standard 50kg bags and 1 MT jumbo bags for safe bulk delivery across India."
      }
    ],
    image: "/minerals/dolomite-granules.webp",
  },
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null;
}
