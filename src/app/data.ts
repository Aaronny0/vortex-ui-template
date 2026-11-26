// Données fictives de démonstration. Montants en unités mineures (XOF : 0 décimale).
export const orders = [
  { id: "CMD-1042", customer: "Awa Diallo", date: "2026-11-24", total: 185000, status: "paid", items: 3 },
  { id: "CMD-1041", customer: "Kofi Mensah", date: "2026-11-24", total: 42500, status: "credit", items: 1 },
  { id: "CMD-1040", customer: "Fatou Ndiaye", date: "2026-11-23", total: 310000, status: "paid", items: 5 },
  { id: "CMD-1039", customer: "Jean Kouassi", date: "2026-11-22", total: 76000, status: "partially_refunded", items: 2 },
  { id: "CMD-1038", customer: "Mariam Traoré", date: "2026-11-21", total: 128900, status: "draft", items: 4 },
  { id: "CMD-1037", customer: "Ibrahim Sow", date: "2026-11-20", total: 15000, status: "refunded", items: 1 },
  { id: "CMD-1036", customer: "Aïcha Bamba", date: "2026-11-19", total: 264000, status: "paid", items: 6 },
];

export const weekly = [
  { label: "Lun", value: 420 }, { label: "Mar", value: 610 }, { label: "Mer", value: 380 }, { label: "Jeu", value: 720 },
  { label: "Ven", value: 890 }, { label: "Sam", value: 1040 }, { label: "Dim", value: 560 },
];

export const topProducts = [
  { name: "Casque sans fil Pro", sold: 48, share: 82 },
  { name: "Chargeur rapide 65 W", sold: 36, share: 61 },
  { name: "Coque renforcée", sold: 29, share: 49 },
  { name: "Câble USB-C 2 m", sold: 21, share: 36 },
];
