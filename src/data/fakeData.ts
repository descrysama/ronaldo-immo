export type Property = {
  id: string
  title: string
  price: number
  type: "Appartement" | "Maison" | "Studio"
  surface: number
  rooms: number
  address: string
  city: string
  description: string
  images: string[]
  features: string[]
  dpe: "A" | "B" | "C" | "D" | "E"
  scans: number
  leads: number
  virtualTourUrl?: string
}

export const fakeProperties: Property[] = [
  {
    id: "1",
    title: "Bel appartement lumineux avec terrasse",
    price: 285000,
    type: "Appartement",
    surface: 72,
    rooms: 3,
    address: "14 Rue des Lilas",
    city: "Lyon 6e",
    description:
      "Superbe appartement de 72m² entièrement rénové, situé au 3ème étage avec ascenseur. Séjour lumineux ouvrant sur une terrasse de 12m², cuisine équipée ouverte, 2 chambres avec rangements, salle de bain moderne. Cave et parking inclus.",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800",
    ],
    features: ["Terrasse 12m²", "Parking", "Cave", "Ascenseur", "Double vitrage"],
    dpe: "B",
    scans: 128,
    leads: 14,
    virtualTourUrl: "#",
  },
  {
    id: "2",
    title: "Maison familiale avec jardin",
    price: 490000,
    type: "Maison",
    surface: 145,
    rooms: 5,
    address: "8 Allée des Chênes",
    city: "Villeurbanne",
    description:
      "Belle maison de ville de 145m² sur 3 niveaux. Au rez-de-chaussée : cuisine ouverte sur salon/séjour et jardin privatif de 80m². À l'étage : 4 chambres dont une suite parentale, salle de bain et salle d'eau. Combles aménageables.",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    ],
    features: ["Jardin 80m²", "Garage double", "Cave", "Combles aménageables"],
    dpe: "C",
    scans: 87,
    leads: 9,
  },
  {
    id: "3",
    title: "Studio meublé proche Part-Dieu",
    price: 129000,
    type: "Studio",
    surface: 28,
    rooms: 1,
    address: "32 Cours Lafayette",
    city: "Lyon 3e",
    description:
      "Studio entièrement meublé et équipé de 28m², idéal investissement locatif. Cuisine intégrée, coin nuit séparé, salle de bain avec douche à l'italienne. Résidence sécurisée avec digicode et interphone.",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
    ],
    features: ["Meublé", "Digicode", "Proche transports", "Double vitrage"],
    dpe: "D",
    scans: 203,
    leads: 21,
  },
  {
    id: "4",
    title: "Appartement haussmannien avec vue dégagée",
    price: 420000,
    type: "Appartement",
    surface: 98,
    rooms: 4,
    address: "5 Place Bellecour",
    city: "Lyon 2e",
    description:
      "Somptueux appartement haussmannien de 98m² au 4ème étage avec ascenseur. Hauteur sous plafond 3m20, parquet ancien, moulures d'époque. Séjour de 35m², 3 chambres, cuisine entièrement rénovée, double exposition.",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
      "https://images.unsplash.com/photo-1505873242700-f289a29e1724?w=800",
      "https://images.unsplash.com/photo-1519643381401-22c77e60520e?w=800",
    ],
    features: ["Parquet ancien", "Moulures", "Ascenseur", "Cave", "Digicode"],
    dpe: "E",
    scans: 156,
    leads: 18,
    virtualTourUrl: "#",
  },
]

export const agencyStats = {
  totalLeads: 62,
  totalScans: 574,
  conversionRate: 10.8,
  avgTimeToContact: "4h",
  activeProperties: 4,
  monthlyGrowth: 23,
}

export const testimonials = [
  {
    name: "Marie Dupont",
    agency: "Dupont Immobilier",
    city: "Lyon",
    text: "Depuis ImmoScan, on reçoit des leads bien plus qualifiés. Les prospects arrivent déjà informés et motivés, c'est un gain de temps énorme pour notre équipe.",
    rating: 5,
    avatar: "MD",
  },
  {
    name: "Pierre Renault",
    agency: "Renault & Associés",
    city: "Villeurbanne",
    text: "Le QR code sur nos panneaux \"À vendre\" génère des contacts même le week-end. On a signé 3 mandats supplémentaires le mois dernier grâce à ça.",
    rating: 5,
    avatar: "PR",
  },
  {
    name: "Sophie Martin",
    agency: "Cabinet Martin",
    city: "Grenoble",
    text: "L'installation a pris 2 heures, la prise en main est intuitive. Le tableau de bord me montre exactement combien de personnes scannent chaque bien. Top !",
    rating: 5,
    avatar: "SM",
  },
]
