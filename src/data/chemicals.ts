import { ChemicalProduct } from "../types";

export const CHEMICAL_PRODUCTS: ChemicalProduct[] = [
  {
    id: "chem-001",
    name: "Ácido Sulfúrico 98% AR",
    iupacName: "Ácido sulfúrico",
    casNumber: "7664-93-9",
    chemicalFormula: "H₂SO₄",
    molecularWeight: "98.079 g/mol",
    referenceSKU: "REF-SULF-98-AR",
    category: "Ácidos y Bases",
    purityGrade: "Analítico AR (≥ 98.0%)",
    basePriceUSD: 38.50,
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Ácido mineral denso, incoloro e higroscópico de alta pureza analítica. Utilizado como agente deshidratante, catalizador de síntesis orgánica y reactivo de titulación cuantitativa en laboratorios de control de calidad.",
    applications: [
      "Síntesis de fertilizantes y sulfatos",
      "Titulación acidimétrica en laboratorio",
      "Refinación de petróleo y polímeros",
      "Ajuste de pH industrial"
    ],
    packagingOptions: [
      { id: "pack-1l", label: "Frasco Vidrio Ámbar 1 L", multiplier: 1, priceUSD: 38.50 },
      { id: "pack-2.5l", label: "Frasco Vidrio Ámbar 2.5 L", multiplier: 2.3, priceUSD: 88.55 },
      { id: "pack-20l", label: "Garrafa HDPE 20 L", multiplier: 16, priceUSD: 616.00 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["corrosive", "health-hazard"],
    hazardStatements: [
      "H314: Provoca quemaduras graves en la piel y lesiones oculares graves.",
      "H290: Puede ser corrosivo para los metales."
    ],
    precautionaryStatements: [
      "P280: Llevar guantes, prendas, gafas y máscara de protección.",
      "P305+P351+P338: EN CASO DE CONTACTO CON LOS OJOS: Enjuagar cuidadosamente con agua durante varios minutos."
    ],
    physicalProperties: {
      appearance: "Líquido aceitoso incoloro e inodoro",
      density: "1.84 g/cm³ a 20 °C",
      boilingPoint: "337 °C",
      meltingPoint: "10 °C",
      solubility: "Completamente miscible en agua (reacción fuertemente exotérmica)"
    },
    storageConditions: "Almacenar en gabinete exclusivo para ácidos corrosivos, lejos de agua, bases fuertes y materiales orgánicos reductores.",
    inStock: true,
    featured: true
  },
  {
    id: "chem-002",
    name: "Acetona HPLC / Espectroscopía",
    iupacName: "Propan-2-ona",
    casNumber: "67-64-1",
    chemicalFormula: "C₃H₆O",
    molecularWeight: "58.08 g/mol",
    referenceSKU: "REF-ACE-HPLC-02",
    category: "Disolventes Orgánicos",
    purityGrade: "Grado HPLC (≥ 99.9%)",
    basePriceUSD: 29.00,
    imageUrl: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Disolvente orgánico aprótico de alta volatilidad y ultra baja absorbancia UV. Filtrado a 0.2 micras para su uso directo en cromatografía líquida de alta resolución (HPLC) y análisis espectrofotométrico.",
    applications: [
      "Fase móvil para cromatografía HPLC/UHPLC",
      "Extracción y purificación analítica",
      "Limpieza de instrumental cromatográfico de alta precisión"
    ],
    packagingOptions: [
      { id: "pack-1l", label: "Frasco Cristal Especial 1 L", multiplier: 1, priceUSD: 29.00 },
      { id: "pack-4l", label: "Frasco Vidrio Especial 4 L", multiplier: 3.6, priceUSD: 104.40 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["flammable", "irritant"],
    hazardStatements: [
      "H225: Líquido y vapores muy inflamables.",
      "H319: Provoca irritación ocular grave.",
      "H336: Puede provocar somnolencia o vértigo."
    ],
    precautionaryStatements: [
      "P210: Mantener alejado del calor, chispas, llamas al descubierto.",
      "P261: Evitar respirar vapores/aerosoles."
    ],
    physicalProperties: {
      appearance: "Líquido incoloro de olor aromático dulce",
      density: "0.791 g/cm³ a 20 °C",
      boilingPoint: "56.05 °C",
      meltingPoint: "-94.7 °C",
      solubility: "Miscible en agua, etanol y éter etílico"
    },
    storageConditions: "Almacenar en almacén anti-explosión para inflamables a temperaturas de 15 a 25 °C con ventilación forzada.",
    inStock: true,
    featured: true
  },
  {
    id: "chem-003",
    name: "Hidróxido de Sodio en Perlas AR",
    iupacName: "Hidróxido de sodio",
    casNumber: "1310-73-2",
    chemicalFormula: "NaOH",
    molecularWeight: "39.997 g/mol",
    referenceSKU: "REF-NAOH-PEARL-AR",
    category: "Ácidos y Bases",
    purityGrade: "Analítico AR (≥ 99.0%)",
    basePriceUSD: 22.50,
    imageUrl: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Base fuerte altamente higroscópica y deliquescente presentada en lentejas/perlas uniformes de alta pureza. Indispensable para preparación de soluciones volumétricas normalizadas y saponificación.",
    applications: [
      "Estandarización y valoraciones cuantitativas volumétricas",
      "Ajuste alcalino en bioprocesos y tratamiento de agua",
      "Síntesis de jabones, detergentes e hidróxidos mixtos"
    ],
    packagingOptions: [
      { id: "pack-1kg", label: "Frasco Polietileno 1 kg", multiplier: 1, priceUSD: 22.50 },
      { id: "pack-5kg", label: "Cubeta Sellada 5 kg", multiplier: 4.2, priceUSD: 94.50 },
      { id: "pack-25kg", label: "Saco Hermético 25 kg", multiplier: 18, priceUSD: 405.00 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["corrosive"],
    hazardStatements: [
      "H314: Provoca quemaduras graves en la piel y lesiones oculares graves.",
      "H290: Puede ser corrosivo para los metales."
    ],
    physicalProperties: {
      appearance: "Sólido cristalino blanco en perlas/lentejas",
      density: "2.13 g/cm³",
      boilingPoint: "1388 °C",
      meltingPoint: "323 °C",
      solubility: "1090 g/L en agua a 20 °C (desprendimiento intenso de calor)"
    },
    storageConditions: "Almacenar herméticamente cerrado en recipiente polimérico seco, protegido contra dióxido de carbono y humedad ambiental.",
    inStock: true,
    featured: false
  },
  {
    id: "chem-004",
    name: "Metanol Anhidro Grado Reactivo",
    iupacName: "Metanol",
    casNumber: "67-56-1",
    chemicalFormula: "CH₃OH",
    molecularWeight: "32.04 g/mol",
    referenceSKU: "REF-MET-ANH-04",
    category: "Disolventes Orgánicos",
    purityGrade: "Analítico AR (≥ 99.8%)",
    basePriceUSD: 25.00,
    imageUrl: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Alcohol primario volátil con contenido de agua < 0.005%. Excelente disolvente reactivo en síntesis de ésteres, reactivo de Karl Fischer y análisis por espectrometría de masas.",
    applications: [
      "Reactivo para titulación Karl Fischer (medición de humedad)",
      "Síntesis química de metil-ésteres y biodiesel",
      "Extracción botánica e inmunoensayos"
    ],
    packagingOptions: [
      { id: "pack-1l", label: "Frasco Vidrio 1 L", multiplier: 1, priceUSD: 25.00 },
      { id: "pack-2.5l", label: "Frasco Vidrio 2.5 L", multiplier: 2.2, priceUSD: 55.00 },
      { id: "pack-200l", label: "Tambor Metálico 200 L", multiplier: 135, priceUSD: 3375.00 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["flammable", "toxic", "health-hazard"],
    hazardStatements: [
      "H225: Líquido y vapores muy inflamables.",
      "H301+H311+H331: Tóxico en caso de ingestión, contacto con la piel o inhalación.",
      "H370: Provoca daños en los órganos (sistema nervioso central, nervio óptico)."
    ],
    physicalProperties: {
      appearance: "Líquido transparente e incoloro",
      density: "0.792 g/cm³ a 20 °C",
      boilingPoint: "64.7 °C",
      meltingPoint: "-97.6 °C",
      solubility: "Completamente miscible en agua y solventes orgánicos"
    },
    storageConditions: "Almacenar bajo llave en gabinete para inflamables tóxicos con ventilación a prueba de chispa.",
    inStock: true,
    featured: true
  },
  {
    id: "chem-005",
    name: "Sulfato de Cobre Pentahidratado 99%",
    iupacName: "Sulfato de cobre(II) pentahidratado",
    casNumber: "7758-99-8",
    chemicalFormula: "CuSO₄·5H₂O",
    molecularWeight: "249.68 g/mol",
    referenceSKU: "REF-CUSO4-5H2O-99",
    category: "Sales e Inorgánicos",
    purityGrade: "Analítico AR (≥ 99.0%)",
    basePriceUSD: 28.00,
    imageUrl: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Sal inorgánica cristalina de intenso color azul turquesa. Utilizada como patrón colorimétrico, reactivo de Fehling para azúcares reductores, fungicida de laboratorio y electrolito galvanoplástico.",
    applications: [
      "Reactivo de Fehling A para determinación de azúcares",
      "Suplemento de micronutrientes y síntesis de complejos de coordinación",
      "Galvanoplastia y electrodeposición de cobre",
      "Control de algas e investigaciones biológicas"
    ],
    packagingOptions: [
      { id: "pack-500g", label: "Frasco Polipropileno 500 g", multiplier: 1, priceUSD: 28.00 },
      { id: "pack-2.5kg", label: "Tarro Sellado 2.5 kg", multiplier: 4, priceUSD: 112.00 },
      { id: "pack-25kg", label: "Saco Multicapa 25 kg", multiplier: 30, priceUSD: 840.00 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["toxic", "irritant", "environmental"],
    hazardStatements: [
      "H302: Nocivo en caso de ingestión.",
      "H315: Provoca irritación cutánea.",
      "H319: Provoca irritación ocular grave.",
      "H410: Muy tóxico para los organismos acuáticos, con efectos nocivos duraderos."
    ],
    physicalProperties: {
      appearance: "Cristales triclínicos azulosos intensos inodoros",
      density: "2.286 g/cm³",
      boilingPoint: "Descompone > 150 °C",
      meltingPoint: "110 °C (pierde agua de cristalización)",
      solubility: "317 g/L en agua a 20 °C"
    },
    storageConditions: "Almacenar en lugar fresco, seco y bien ventilado. Evitar vertidos al alcantarillado público.",
    inStock: true,
    featured: false
  },
  {
    id: "chem-006",
    name: "Etanol Absoluto 99.8% Grado Analítico",
    iupacName: "Etanol",
    casNumber: "64-17-5",
    chemicalFormula: "C₂H₅OH",
    molecularWeight: "46.07 g/mol",
    referenceSKU: "REF-ETOH-ABS-998",
    category: "Disolventes Orgánicos",
    purityGrade: "Analítico AR (≥ 99.8%)",
    basePriceUSD: 31.00,
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Alcohol etílico deshidratado no desnaturalizado de altísima pureza. Libre de benceno y bajo en humedad, idóneo para biología molecular, tinción histológica y preparación de soluciones de reactivos.",
    applications: [
      "Precipitación de ADN/ARN en biología molecular",
      "Fijación e histología tisular",
      "Solvente extracción de aceites esenciales y farmacia",
      "Síntesis orgánica fina"
    ],
    packagingOptions: [
      { id: "pack-1l", label: "Frasco Vidrio Especial 1 L", multiplier: 1, priceUSD: 31.00 },
      { id: "pack-2.5l", label: "Frasco Vidrio 2.5 L", multiplier: 2.3, priceUSD: 71.30 },
      { id: "pack-20l", label: "Garrafa Anti-estática 20 L", multiplier: 15, priceUSD: 465.00 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["flammable", "irritant"],
    hazardStatements: [
      "H225: Líquido y vapores muy inflamables.",
      "H319: Provoca irritación ocular grave."
    ],
    physicalProperties: {
      appearance: "Líquido incoloro móvil con olor característico",
      density: "0.789 g/cm³ a 20 °C",
      boilingPoint: "78.37 °C",
      meltingPoint: "-114.1 °C",
      solubility: "Completamente miscible en agua y la mayoría de solventes orgánicos"
    },
    storageConditions: "Almacenar a temperatura ambiente en gabinetes certificados para líquidos inflamables.",
    inStock: true,
    featured: true
  },
  {
    id: "chem-007",
    name: "Ácido Clorhídrico 37% Fumante AR",
    iupacName: "Ácido clorhídrico",
    casNumber: "7647-01-0",
    chemicalFormula: "HCl",
    molecularWeight: "36.46 g/mol",
    referenceSKU: "REF-HCL-37-AR",
    category: "Ácidos y Bases",
    purityGrade: "Analítico AR (36.5% - 38.0%)",
    basePriceUSD: 34.00,
    imageUrl: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Solución acuosa saturada de cloruro de hidrógeno fumante. Posee gran poder digestor de metales y minerales para análisis por espectrometría ICP-OES y digestión en microondas.",
    applications: [
      "Digestión ácida de muestras para análisis multielemental ICP",
      "Ajuste cuantitativo de pH e hidrólisis ácida de proteínas",
      "Decapado y activación de superficies metálicas"
    ],
    packagingOptions: [
      { id: "pack-1l", label: "Frasco Vidrio Plastificado 1 L", multiplier: 1, priceUSD: 34.00 },
      { id: "pack-2.5l", label: "Frasco Vidrio Plastificado 2.5 L", multiplier: 2.2, priceUSD: 74.80 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["corrosive", "irritant"],
    hazardStatements: [
      "H314: Provoca quemaduras graves en la piel y lesiones oculares graves.",
      "H335: Puede irritar las vías respiratorias.",
      "H290: Puede ser corrosivo para los metales."
    ],
    physicalProperties: {
      appearance: "Líquido transparente ligeramente amarillento fumante",
      density: "1.19 g/cm³ a 20 °C",
      boilingPoint: "108.5 °C (azeótropo 20.2%)",
      meltingPoint: "-30 °C",
      solubility: "Soluble en agua en todas proporciones"
    },
    storageConditions: "Manipular estrictamente bajo campana de extracción de gases. Guardar en gabinete ventilado para corrosivos.",
    inStock: true,
    featured: false
  },
  {
    id: "chem-008",
    name: "Nitrato de Plata 0.1 N Solución Estándar",
    iupacName: "Nitrato de plata",
    casNumber: "7761-88-8",
    chemicalFormula: "AgNO₃",
    molecularWeight: "169.87 g/mol",
    referenceSKU: "REF-AGNO3-01N-STD",
    category: "Estándares Analíticos",
    purityGrade: "Estándar Volumétrico Trazable NIST",
    basePriceUSD: 68.00,
    imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Solución valorada exactamente a 0.1000 N (mol/L) trazable a estándares primarios NIST. Utilizada primordialmente en determinaciones argentométricas de haluros (métodos de Mohr y Volhard).",
    applications: [
      "Valoración argentométrica de cloruros en agua potable e industrial",
      "Determinación de cianuros y halógenos en muestras ambientales",
      "Estandarización analítica volumétrica de laboratorio"
    ],
    packagingOptions: [
      { id: "pack-500ml", label: "Frasco Inactínico 500 mL", multiplier: 1, priceUSD: 68.00 },
      { id: "pack-1l", label: "Frasco Inactínico 1 L", multiplier: 1.8, priceUSD: 122.40 }
    ],
    ghsSignalWord: "Atención",
    ghsPictograms: ["corrosive", "environmental"],
    hazardStatements: [
      "H315: Provoca irritación cutánea.",
      "H319: Provoca irritación ocular grave.",
      "H410: Muy tóxico para los organismos acuáticos con efectos nocivos duraderos."
    ],
    physicalProperties: {
      appearance: "Líquido transparente incoloro sensible a la luz",
      density: "1.015 g/cm³ a 20 °C",
      boilingPoint: "100 °C",
      meltingPoint: "N/A (Solución)",
      solubility: "Completamente miscible en agua"
    },
    storageConditions: "Proteger rigurosamente de la luz solar en recipiente inactínico ámbar hermético a 15 - 25 °C.",
    inStock: true,
    featured: true
  },
  {
    id: "chem-009",
    name: "Isopropanol (IPA) 99.9% Electrónico / Farmacéutico",
    iupacName: "Propan-2-ol",
    casNumber: "67-63-0",
    chemicalFormula: "C₃H₈O",
    molecularWeight: "60.10 g/mol",
    referenceSKU: "REF-IPA-999-USP",
    category: "Disolventes Orgánicos",
    purityGrade: "Farmacéutico USP / Semiconductor",
    basePriceUSD: 26.50,
    imageUrl: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Alcohol isopropílico de pureza ultra-alta con residuo no volátil extremadamente bajo. Excelente agente desengrasante, desinfectante de superficies limpias e intermediario de extracción de síntesis.",
    applications: [
      "Limpieza de obleas de silicio y tarjetas electrónicas PCB",
      "Formulación de desinfectantes farmacéuticos y antisépticos",
      "Solvente de extracción para análisis de grasas y aceites"
    ],
    packagingOptions: [
      { id: "pack-1l", label: "Frasco HDPE 1 L", multiplier: 1, priceUSD: 26.50 },
      { id: "pack-4l", label: "Garrafa HDPE 4 L", multiplier: 3.4, priceUSD: 90.10 },
      { id: "pack-200l", label: "Tambor Metálico 200 L", multiplier: 120, priceUSD: 3180.00 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["flammable", "irritant"],
    hazardStatements: [
      "H225: Líquido y vapores muy inflamables.",
      "H319: Provoca irritación ocular grave.",
      "H336: Puede provocar somnolencia o vértigo."
    ],
    physicalProperties: {
      appearance: "Líquido transparente incoloro de olor característico",
      density: "0.785 g/cm³ a 20 °C",
      boilingPoint: "82.6 °C",
      meltingPoint: "-89 °C",
      solubility: "Miscible en agua, metanol, éter y cloroformo"
    },
    storageConditions: "Almacenar en zona de líquidos inflamables aislada de fuentes de chispas e ignición.",
    inStock: true,
    featured: false
  },
  {
    id: "chem-010",
    name: "Carbonato de Sodio Anhidro AR",
    iupacName: "Carbonato de sodio",
    casNumber: "497-19-8",
    chemicalFormula: "Na₂CO₃",
    molecularWeight: "105.99 g/mol",
    referenceSKU: "REF-NA2CO3-ANH-AR",
    category: "Sales e Inorgánicos",
    purityGrade: "Analítico AR (≥ 99.8%)",
    basePriceUSD: 19.80,
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Patrón primario alcalino anhidro de gran estabilidad. Se emplea en estandarización exacta de ácidos fuertes, disgregación por fusión salina de minerales refractarios y amortiguador tampón.",
    applications: [
      "Patrón primario para titulación de ácido clorhídrico y sulfúrico",
      "Fundente alcalino para análisis mineralógico por fusión",
      "Ajuste de alcalinidad alcalina e investigaciones químicas"
    ],
    packagingOptions: [
      { id: "pack-500g", label: "Tarro Polietileno 500 g", multiplier: 1, priceUSD: 19.80 },
      { id: "pack-1kg", label: "Tarro Polietileno 1 kg", multiplier: 1.8, priceUSD: 35.64 },
      { id: "pack-25kg", label: "Saco Sellado 25 kg", multiplier: 22, priceUSD: 435.60 }
    ],
    ghsSignalWord: "Atención",
    ghsPictograms: ["irritant"],
    hazardStatements: [
      "H319: Provoca irritación ocular grave."
    ],
    physicalProperties: {
      appearance: "Polvo fino blanco higroscópico inodoro",
      density: "2.54 g/cm³",
      boilingPoint: "Descompone a > 850 °C",
      meltingPoint: "851 °C",
      solubility: "220 g/L en agua a 20 °C"
    },
    storageConditions: "Mantener el recipiente herméticamente cerrado en ambiente seco para evitar hidratación parcial.",
    inStock: true,
    featured: false
  },
  {
    id: "chem-011",
    name: "Peróxido de Hidrógeno 30% w/w (100 Vol) AR",
    iupacName: "Peróxido de hidrógeno",
    casNumber: "7722-84-1",
    chemicalFormula: "H₂O₂",
    molecularWeight: "34.01 g/mol",
    referenceSKU: "REF-H2O2-30-AR",
    category: "Reactivos de Laboratorio",
    purityGrade: "Analítico AR (29.0% - 31.0%)",
    basePriceUSD: 33.00,
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Agente oxidante fuerte estabilizado. Utilizado ampliamente en digestión oxidativa de muestras orgánicas, blanqueamiento químico, reacciones de Fenton y síntesis de epóxidos.",
    applications: [
      "Digestión de materia orgánica en análisis ambiental",
      "Procesos de oxidación avanzada (AOP) Fenton",
      "Agente blanqueador y desinfectante industrial de alto nivel"
    ],
    packagingOptions: [
      { id: "pack-1l", label: "Frasco HDPE Válvula de Desgasificación 1 L", multiplier: 1, priceUSD: 33.00 },
      { id: "pack-2.5l", label: "Frasco HDPE Válvula 2.5 L", multiplier: 2.3, priceUSD: 75.90 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["oxidizing", "corrosive", "irritant"],
    hazardStatements: [
      "H272: Puede agravar un incendio; comburente.",
      "H302+H332: Nocivo en caso de ingestión o inhalación.",
      "H318: Provoca lesiones oculares graves."
    ],
    physicalProperties: {
      appearance: "Líquido transparente incoloro de olor picante leve",
      density: "1.11 g/cm³ a 20 °C",
      boilingPoint: "106 °C",
      meltingPoint: "-26 °C",
      solubility: "Completamente miscible en agua en todas las proporciones"
    },
    storageConditions: "Almacenar en recipiente provisto de tapa con válvula de alivio de presión, protegido del calor y luz directa.",
    inStock: true,
    featured: true
  },
  {
    id: "chem-012",
    name: "Tween 20 (Polisorbato 20) Grado Biología Molecular",
    iupacName: "Polioxietilensorbitan monolaurato",
    casNumber: "9005-64-5",
    chemicalFormula: "C₅₈H₁₁₄O₂₆ (aprox.)",
    molecularWeight: "~1228 g/mol",
    referenceSKU: "REF-TWEEN20-BIO",
    category: "Surfactantes",
    purityGrade: "Pureza para Biología / ELISA",
    basePriceUSD: 42.00,
    imageUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Surfactante no iónico no desnaturalizante. Esencial como agente de bloqueo y lavado en inmunoensayos ELISA, Western Blotting y estabilización de suspensiones proteicas.",
    applications: [
      "Agente de bloqueo y lavado en ELISA y Western Blot",
      "Emulsificación de aceites e ingredientes lipofílicos",
      "Solubilización suave de proteínas de membrana"
    ],
    packagingOptions: [
      { id: "pack-500ml", label: "Frasco Vidrio Ámbar 500 mL", multiplier: 1, priceUSD: 42.00 },
      { id: "pack-1l", label: "Frasco Vidrio Ámbar 1 L", multiplier: 1.8, priceUSD: 75.60 }
    ],
    ghsSignalWord: "Sin clasificación",
    ghsPictograms: ["none"],
    hazardStatements: [
      "No está clasificado como sustancia peligrosa según el SGA/GHS."
    ],
    physicalProperties: {
      appearance: "Líquido viscoso amarillo claro/ámbar",
      density: "1.10 g/cm³",
      boilingPoint: "> 100 °C",
      meltingPoint: "N/A",
      solubility: "Muy soluble en agua, etanol y metanol"
    },
    storageConditions: "Mantener herméticamente cerrado a 15 - 25 °C en lugar seco y oscuro.",
    inStock: true,
    featured: false
  },
  {
    id: "chem-013",
    name: "Xileno Mezcla de Isómeros Grado Reactivo",
    iupacName: "Xileno (dimetilbenceno)",
    casNumber: "1330-20-7",
    chemicalFormula: "C₈H₁₀",
    molecularWeight: "106.17 g/mol",
    referenceSKU: "REF-XYL-AR-13",
    category: "Disolventes Orgánicos",
    purityGrade: "Analítico AR (≥ 98.5%)",
    basePriceUSD: 27.50,
    imageUrl: "https://images.unsplash.com/photo-1514995669114-6081e934b693?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Mezcla de ortho, meta y para xileno purificada. Utilizado masivamente en laboratorios de anatomía patológica para diafanización/aclaramiento de cortes histológicos y montajes de láminas.",
    applications: [
      "Diafanización y procesamiento tisular histopatológico",
      "Solvente para barnices, resinas sintéticas y caucho",
      "Análisis cromatográfico de hidrocarburos"
    ],
    packagingOptions: [
      { id: "pack-1l", label: "Frasco Vidrio Ámbar 1 L", multiplier: 1, priceUSD: 27.50 },
      { id: "pack-4l", label: "Frasco Vidrio Ámbar 4 L", multiplier: 3.5, priceUSD: 96.25 },
      { id: "pack-200l", label: "Tambor de Acero 200 L", multiplier: 110, priceUSD: 3025.00 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["flammable", "irritant", "health-hazard"],
    hazardStatements: [
      "H226: Líquido y vapores inflamables.",
      "H312+H332: Nocivo en contacto con la piel o si se inhala.",
      "H315: Provoca irritación cutánea.",
      "H304: Puede ser mortal en caso de ingestión y penetración en las vías respiratorias."
    ],
    physicalProperties: {
      appearance: "Líquido transparente incoloro de olor aromático dulce",
      density: "0.86 g/cm³ a 20 °C",
      boilingPoint: "137 - 140 °C",
      meltingPoint: "-47.8 °C",
      solubility: "Insoluble en agua (0.2 g/L); miscible con la mayoría de insolventes orgánicos"
    },
    storageConditions: "Almacenar en bodegas de solventes inflamables con conexión a tierra eléctrica anti-estática.",
    inStock: true,
    featured: false
  },
  {
    id: "chem-014",
    name: "Ácido Nítrico 65% AR para Análisis de Trazas",
    iupacName: "Ácido nítrico",
    casNumber: "7697-37-2",
    chemicalFormula: "HNO₃",
    molecularWeight: "63.01 g/mol",
    referenceSKU: "REF-HNO3-65-TRACE",
    category: "Ácidos y Bases",
    purityGrade: "Análisis de Trazas Metálicas TracePure",
    basePriceUSD: 54.00,
    imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Ácido monobásico fuerte de alta pureza especial con niveles de impurezas metálicas < 1 ppb. Imprescindible para disolución y preparación de muestras en ICP-MS y Espectrometría de Absorción Atómica (AAS).",
    applications: [
      "Digestión ácida de alta sensibilidad para ICP-MS y AAS",
      "Pasivación química de aceros inoxidables en industria médica",
      "Síntesis de nitratos orgánicos e inorgánicos"
    ],
    packagingOptions: [
      { id: "pack-1l", label: "Frasco Fluoropolímero 1 L", multiplier: 1, priceUSD: 54.00 },
      { id: "pack-2.5l", label: "Frasco Fluoropolímero 2.5 L", multiplier: 2.2, priceUSD: 118.80 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["oxidizing", "corrosive", "toxic"],
    hazardStatements: [
      "H272: Puede agravar un incendio; comburente.",
      "H314: Provoca quemaduras graves en la piel y lesiones oculares graves.",
      "H331: Tóxico en caso de inhalación."
    ],
    physicalProperties: {
      appearance: "Líquido incoloro a rojizo transparente",
      density: "1.39 g/cm³ a 20 °C",
      boilingPoint: "121 °C",
      meltingPoint: "-41 °C",
      solubility: "Completamente miscible en agua"
    },
    storageConditions: "Guardar aislado de materiales orgánicos, reductores, celulosa y solventes combustibles.",
    inStock: true,
    featured: true
  },
  {
    id: "chem-015",
    name: "Sulfato de Sodio Anhidro Granular AR",
    iupacName: "Sulfato de sodio",
    casNumber: "7757-82-6",
    chemicalFormula: "Na₂SO₄",
    molecularWeight: "142.04 g/mol",
    referenceSKU: "REF-NA2SO4-ANH-GR",
    category: "Sales e Inorgánicos",
    purityGrade: "Analítico AR (≥ 99.0%)",
    basePriceUSD: 21.00,
    imageUrl: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Agente desecante neutro inoloro granular. Utilizado extensivamente para remover remanentes de humedad acuosa de extractos de solventes orgánicos antes de análisis cromatográfico por GC-MS.",
    applications: [
      "Secado de fase orgánica previo a rotavapor o análisis cromatográfico GC",
      "Fabricación de detergentes sintéticos e industria textil",
      "Estandarización de baño galvánico"
    ],
    packagingOptions: [
      { id: "pack-1kg", label: "Frasco Polietileno 1 kg", multiplier: 1, priceUSD: 21.00 },
      { id: "pack-5kg", label: "Cubeta Plástica 5 kg", multiplier: 4, priceUSD: 84.00 },
      { id: "pack-25kg", label: "Saco Reforzado 25 kg", multiplier: 16, priceUSD: 336.00 }
    ],
    ghsSignalWord: "Sin clasificación",
    ghsPictograms: ["none"],
    hazardStatements: [
      "Sustancia no clasificada como peligrosa según la norma GHS."
    ],
    physicalProperties: {
      appearance: "Sólido cristalino o granular blanco inodoro",
      density: "2.68 g/cm³",
      boilingPoint: "1429 °C",
      meltingPoint: "884 °C",
      solubility: "195 g/L en agua a 20 °C"
    },
    storageConditions: "Almacenar en lugar seco herméticamente cerrado debido a su marcada higroscopicidad.",
    inStock: true,
    featured: false
  },
  {
    id: "chem-016",
    name: "Edetato Disódico (EDTA 2Na) 0.1 M Solución Estándar",
    iupacName: "Sal disódica del ácido etilendiaminotetraacético",
    casNumber: "6381-92-6",
    chemicalFormula: "C₁₀H₁₄N₂Na₂O₈·2H₂O",
    molecularWeight: "372.24 g/mol",
    referenceSKU: "REF-EDTA-01M-STD",
    category: "Estándares Analíticos",
    purityGrade: "Estándar Complexométrico Trazable NIST",
    basePriceUSD: 36.00,
    imageUrl: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Agente quelante de cationes polivalentes valorado con precisión analítica. Empleado en titulación complexométrica para la cuantificación exacta de Dureza Total de Aguas (Calcio y Magnesio).",
    applications: [
      "Determinación volumétrica de dureza total del agua (Ca²⁺ / Mg²⁺)",
      "Análisis complexométrico cuantitativo de metales de transición",
      "Inhibición de oxidación catalizada por trazas de metales"
    ],
    packagingOptions: [
      { id: "pack-1l", label: "Frasco Polietileno 1 L", multiplier: 1, priceUSD: 36.00 },
      { id: "pack-2.5l", label: "Garrafa Polietileno 2.5 L", multiplier: 2.1, priceUSD: 75.60 }
    ],
    ghsSignalWord: "Atención",
    ghsPictograms: ["irritant"],
    hazardStatements: [
      "H332: Nocivo en caso de inhalación de nieblas.",
      "H373: Puede provocar daños en los órganos tras exposiciones prolongadas."
    ],
    physicalProperties: {
      appearance: "Líquido incoloro transparente inodoro",
      density: "1.02 g/cm³ a 20 °C",
      boilingPoint: "100 °C",
      meltingPoint: "N/A",
      solubility: "Completamente miscible en agua"
    },
    storageConditions: "Almacenar en contenedores de plástico inerte entre 15 y 25 °C.",
    inStock: true,
    featured: false
  },
  {
    id: "chem-017",
    name: "Lauril Sulfato de Sodio (SDS / SLS) 99% KOSHER",
    iupacName: "Dodecilsulfato de sodio",
    casNumber: "151-21-3",
    chemicalFormula: "NaC₁₂H₂₅SO₄",
    molecularWeight: "288.38 g/mol",
    referenceSKU: "REF-SDS-99-BIO",
    category: "Surfactantes",
    purityGrade: "Electroforesis / Pureza Especial (≥ 99.0%)",
    basePriceUSD: 39.00,
    imageUrl: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Surfactante aniónico fuerte de alta pureza libre de DNasas y RNasas. Fundamental en geles de electroforesis SDS-PAGE para desnaturalizar y otorgar carga negativa uniforme a las proteínas.",
    applications: [
      "Electroforesis en gel de poliacrilamida de proteínas (SDS-PAGE)",
      "Lisis celular y extracción de ácidos nucleicos",
      "Formulación de cosméticos y detergentes especiales"
    ],
    packagingOptions: [
      { id: "pack-500g", label: "Frasco Polietileno 500 g", multiplier: 1, priceUSD: 39.00 },
      { id: "pack-1kg", label: "Frasco Polietileno 1 kg", multiplier: 1.8, priceUSD: 70.20 },
      { id: "pack-25kg", label: "Saco Sellado 25 kg", multiplier: 20, priceUSD: 780.00 }
    ],
    ghsSignalWord: "Peligro",
    ghsPictograms: ["flammable", "irritant", "health-hazard", "environmental"],
    hazardStatements: [
      "H228: Sólido inflamable.",
      "H302+H332: Nocivo en caso de ingestión o inhalación.",
      "H315: Provoca irritación cutánea.",
      "H318: Provoca lesiones oculares graves."
    ],
    physicalProperties: {
      appearance: "Polvo o agujas finas cristalinas blancas",
      density: "1.1 g/cm³",
      boilingPoint: "Descompone a 216 °C",
      meltingPoint: "205 °C",
      solubility: "130 g/L en agua a 20 °C"
    },
    storageConditions: "Almacenar protegido de la humedad. Usar mascarilla contra polvo fino durante su pesaje.",
    inStock: true,
    featured: false
  },
  {
    id: "chem-018",
    name: "Carbonato de Calcio Precipitado Técnico",
    iupacName: "Carbonato de calcio",
    casNumber: "471-34-1",
    chemicalFormula: "CaCO₃",
    molecularWeight: "100.09 g/mol",
    referenceSKU: "REF-CACO3-IND-25KG",
    category: "Químicos Industriales",
    purityGrade: "Industrial / Técnico (≥ 98.0%)",
    basePriceUSD: 14.50,
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    technicalDescription: "Mineral blanco precipitado (PCC) micronizado con excelente blancura y dispersión. Ampliamente empleado como carga funcional en industrias plásticas, pinturas, papel y neutralización de efluentes.",
    applications: [
      "Carga funcional opacificante para pinturas y polímeros PVC",
      "Neutralización de acidez en efluentes industriales y suelos",
      "Fabricación de papel de alta blancura y cargas agrícolas"
    ],
    packagingOptions: [
      { id: "pack-5kg", label: "Saco de Papel 5 kg", multiplier: 1, priceUSD: 14.50 },
      { id: "pack-25kg", label: "Saco Multicapa 25 kg", multiplier: 3.5, priceUSD: 50.75 },
      { id: "pack-1ton", label: "Saco Big Bag 1000 kg", multiplier: 100, priceUSD: 1450.00 }
    ],
    ghsSignalWord: "Sin clasificación",
    ghsPictograms: ["none"],
    hazardStatements: [
      "Sustancia no peligrosa conforme al Sistema Globalmente Armonizado."
    ],
    physicalProperties: {
      appearance: "Polvo micronizado blanco inodoro",
      density: "2.71 g/cm³",
      boilingPoint: "Descompone a > 800 °C",
      meltingPoint: "1339 °C (a alta presión)",
      solubility: "Prácticamente insoluble en agua (0.013 g/L)"
    },
    storageConditions: "Almacenar en estantes o tarimas aisladas del suelo en área seca y protegida de la lluvia.",
    inStock: true,
    featured: false
  }
];
