import React, { useState } from "react";
import { 
  Sparkles, 
  X, 
  Loader2, 
  Search, 
  FlaskConical, 
  Plus, 
  Check, 
  ShieldAlert, 
  Info,
  CheckCircle2
} from "lucide-react";
import { ChemicalProduct, Currency } from "../types";
import { formatPrice } from "../utils/currency";
import { GhsPictogram } from "./GhsPictogram";

interface AiChemicalLookupModalProps {
  isOpen: boolean;
  currency: Currency;
  onClose: () => void;
  onAddGeneratedProduct: (product: ChemicalProduct) => void;
}

export const AiChemicalLookupModal: React.FC<AiChemicalLookupModalProps> = ({
  isOpen,
  currency,
  onClose,
  onAddGeneratedProduct
}) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedResult, setGeneratedResult] = useState<ChemicalProduct | null>(null);
  const [added, setAdded] = useState(false);

  const sampleQueries = [
    "Cloroformo Grado HPLC",
    "Permanganato de Potasio 99%",
    "Ácido Acético Glacial AR",
    "Bicarbonato de Sodio USP",
    "Tetrahidrofurano (THF) Anhidro",
    "Bromuro de Etidio 10 mg/mL"
  ];

  const handleSearch = async (targetQuery?: string) => {
    const searchQuery = targetQuery || query;
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setGeneratedResult(null);
    setAdded(false);

    try {
      const res = await fetch("/api/chemical/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery })
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "No se pudo generar la ficha del producto químico.");
      }

      const raw = json.data;

      // Transform raw response to ChemicalProduct
      const product: ChemicalProduct = {
        id: `chem-ai-${Date.now()}`,
        name: raw.name || searchQuery,
        iupacName: raw.iupacName,
        casNumber: raw.casNumber || "N/A",
        chemicalFormula: raw.chemicalFormula || "N/A",
        molecularWeight: raw.molecularWeight || "N/A",
        referenceSKU: raw.referenceSKU || `REF-AI-${Math.floor(1000 + Math.random() * 9000)}`,
        category: (raw.category as any) || "Reactivos de Laboratorio",
        purityGrade: raw.purityGrade || "Analítico AR",
        basePriceUSD: raw.basePriceUSD || 35.0,
        imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=800",
        technicalDescription: raw.technicalDescription || "Ficha técnica generada automáticamente.",
        applications: raw.applications || ["Análisis de laboratorio y control de calidad"],
        packagingOptions: (raw.packagingOptions && raw.packagingOptions.length > 0)
          ? raw.packagingOptions.map((label: string, idx: number) => ({
              id: `pack-ai-${idx}`,
              label,
              multiplier: idx === 0 ? 1 : (idx + 1) * 2,
              priceUSD: (raw.basePriceUSD || 35.0) * (idx === 0 ? 1 : (idx + 1) * 1.8)
            }))
          : [
              { id: "pack-1l", label: "Frasco Estándar 1 L / 1 kg", multiplier: 1, priceUSD: raw.basePriceUSD || 35.0 },
              { id: "pack-2.5l", label: "Presentación Grande 2.5 L", multiplier: 2.2, priceUSD: (raw.basePriceUSD || 35.0) * 2.2 }
            ],
        ghsSignalWord: raw.ghsSignalWord || "Atención",
        ghsPictograms: raw.ghsPictograms || ["irritant"],
        hazardStatements: raw.hazardStatements || ["H319: Provoca irritación ocular."],
        physicalProperties: raw.physicalProperties || {
          appearance: "Líquido o sólido de alta pureza",
          density: "N/D",
          boilingPoint: "N/D",
          meltingPoint: "N/D",
          solubility: "Soluble en agua o solventes polares"
        },
        storageConditions: raw.storageConditions || "Almacenar en lugar fresco, seco y adecuadamente ventilado.",
        inStock: true,
        featured: true
      };

      setGeneratedResult(product);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Ocurrió un error al consultar el producto con la IA.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    if (!generatedResult) return;
    onAddGeneratedProduct(generatedResult);
    setAdded(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Buscador & Generador de Fichas Técnicas con IA
              </h3>
              <p className="text-xs text-slate-300">
                Escribe cualquier sustancia o reactivo para obtener su especificación técnica completa
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 space-y-5">
          
          {/* Input & Search Form */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Nombre o Fórmula del Químico:
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <FlaskConical className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="ej. Permanganato de Potasio, THF Anhidro, Ácido Acético..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl pl-9 pr-4 py-2.5 border border-slate-300 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              <button
                onClick={() => handleSearch()}
                disabled={loading || !query.trim()}
                className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all flex items-center gap-2 shrink-0 shadow-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Procesando...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" /> Generar Ficha
                  </>
                )}
              </button>
            </div>

            {/* Quick Chips Sample Prompts */}
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              <span className="text-[11px] text-slate-400 font-semibold mr-1">Ejemplos:</span>
              {sampleQueries.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setQuery(sample);
                    handleSearch(sample);
                  }}
                  className="text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium px-2 py-0.5 rounded-md transition-colors"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
              ⚠️ {error}
            </div>
          )}

          {/* Loading State Skeleton */}
          {loading && (
            <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-3">
              <Loader2 className="w-8 h-8 text-cyan-600 animate-spin mx-auto" />
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Analizando estructura química y normas de seguridad SGA...
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Extrayendo CAS, fórmula molecular, franqueo de precios y propiedades físicas con Gemini IA.
                </p>
              </div>
            </div>
          )}

          {/* Generated Result Preview Card */}
          {generatedResult && !loading && (
            <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 space-y-4 animate-in fade-in duration-300">
              
              <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold px-2 py-0.5 rounded border border-cyan-500/30">
                      {generatedResult.chemicalFormula}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      CAS: {generatedResult.casNumber}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    {generatedResult.name}
                  </h4>
                  {generatedResult.iupacName && (
                    <p className="text-xs text-slate-400 italic">
                      IUPAC: {generatedResult.iupacName}
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Precio Estimado Lista:
                  </span>
                  <span className="text-lg font-black text-emerald-400">
                    {formatPrice(generatedResult.basePriceUSD, currency)}
                  </span>
                </div>
              </div>

              {/* Technical Description */}
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                {generatedResult.technicalDescription}
              </p>

              {/* Specifications Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div className="bg-slate-800 p-2 rounded-lg">
                  <span className="text-[10px] text-slate-400 block font-semibold">Categoría:</span>
                  <span className="font-bold text-cyan-300">{generatedResult.category}</span>
                </div>
                <div className="bg-slate-800 p-2 rounded-lg">
                  <span className="text-[10px] text-slate-400 block font-semibold">Grado Pureza:</span>
                  <span className="font-bold text-slate-200">{generatedResult.purityGrade}</span>
                </div>
                <div className="bg-slate-800 p-2 rounded-lg">
                  <span className="text-[10px] text-slate-400 block font-semibold">Masa Molecular:</span>
                  <span className="font-bold text-slate-200">{generatedResult.molecularWeight}</span>
                </div>
              </div>

              {/* GHS Pictograms Preview */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1">
                  <span className="text-xs text-slate-400 font-bold mr-1">Riesgo SGA:</span>
                  {generatedResult.ghsPictograms.map((p, idx) => (
                    <GhsPictogram key={idx} code={p} size="sm" />
                  ))}
                </div>

                <button
                  onClick={handleAdd}
                  disabled={added}
                  className={`px-4 py-2 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 shadow-md ${
                    added
                      ? "bg-emerald-500 text-white"
                      : "bg-cyan-500 hover:bg-cyan-400 text-slate-950"
                  }`}
                >
                  {added ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> ¡Añadido al Catálogo!
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" /> Agregar Producto al Catálogo
                    </>
                  )}
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
