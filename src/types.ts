export type ChemicalCategory =
  | "Todos"
  | "Reactivos de Laboratorio"
  | "Disolventes Orgánicos"
  | "Ácidos y Bases"
  | "Sales e Inorgánicos"
  | "Estándares Analíticos"
  | "Surfactantes"
  | "Químicos Industriales";

export type PurityGrade =
  | "Todos"
  | "Analítico AR"
  | "Grado HPLC"
  | "Farmacéutico USP"
  | "Industrial / Técnico";

export interface PackagingOption {
  id: string;
  label: string;
  multiplier: number;
  priceUSD: number;
}

export interface PhysicalProperties {
  appearance: string;
  density: string;
  boilingPoint: string;
  meltingPoint: string;
  solubility: string;
}

export interface ChemicalProduct {
  id: string;
  name: string;
  iupacName?: string;
  casNumber: string;
  chemicalFormula: string;
  molecularWeight: string;
  referenceSKU: string;
  category: ChemicalCategory;
  purityGrade: string;
  basePriceUSD: number;
  imageUrl: string;
  technicalDescription: string;
  applications: string[];
  packagingOptions: PackagingOption[];
  ghsSignalWord: "Peligro" | "Atención" | "Sin clasificación";
  ghsPictograms: string[]; // e.g. 'flammable', 'corrosive', 'toxic', 'oxidizing', 'health-hazard', 'environmental', 'irritant'
  hazardStatements: string[];
  precautionaryStatements?: string[];
  physicalProperties: PhysicalProperties;
  storageConditions: string;
  inStock: boolean;
  featured?: boolean;
}

export type Currency = "USD" | "COP" | "EUR";

export interface CartItem {
  id: string;
  product: ChemicalProduct;
  packagingLabel: string;
  quantity: number;
  unitPriceUSD: number;
}

export interface FilterState {
  search: string;
  category: ChemicalCategory;
  purityGrade: PurityGrade;
  maxPrice: number;
  sortBy: "featured" | "price-asc" | "price-desc" | "name" | "cas";
  inStockOnly: boolean;
}

export interface QuoteRequestForm {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  cityCountry: string;
  taxId: string; // NIT / RUC / RFC
  deliveryAddress: string;
  notes: string;
}
