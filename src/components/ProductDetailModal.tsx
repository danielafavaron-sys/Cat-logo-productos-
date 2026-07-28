import React, { useState } from "react";
import { 
  X, 
  FlaskConical, 
  ShieldAlert, 
  FileText, 
  Check, 
  Printer, 
  Download, 
  Package, 
  Layers, 
  Atom, 
  Building, 
  Thermometer, 
  Droplet, 
  Plus
} from "lucide-react";
import { ChemicalProduct, Currency } from "../types";
import { formatPrice } from "../utils/currency";
import { GhsPictogram } from "./GhsPictogram";

interface ProductDetailModalProps {
  product: ChemicalProduct | null;
  currency: Currency;
  onClose: () => void;
  onAddToCart: (product: ChemicalProduct, packagingLabel: string, priceUSD: number, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currency,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [selectedPackagingIndex, setSelectedPackagingIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<"specs" | "safety" | "applications">("specs");

  const selectedPackaging = product.packagingOptions[selectedPackagingIndex] || product.packagingOptions[0];
  const unitPriceUSD = selectedPackaging.priceUSD;
  const totalPriceUSD = unitPriceUSD * quantity;

  const handleAdd = () => {
    onAddToCart(product, selectedPackaging.label, unitPriceUSD, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden my-auto max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header Bar */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-600/30 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-cyan-300 font-bold bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  {product.referenceSKU}
                </span>
                <span className="text-xs text-slate-400 font-mono">CAS: {product.casNumber}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white line-clamp-1">
                Ficha Técnica: {product.name}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors text-xs flex items-center gap-1"
              title="Imprimir o guardar Ficha Técnica PDF"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Imprimir Ficha</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6 flex-1">
          
          {/* Top Hero Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            
            {/* Image Column */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col items-center">
              <img
                src={product.imageUrl}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover rounded-lg shadow-2xs"
              />
              <div className="mt-3 w-full space-y-1.5 text-center">
                <span className="inline-block bg-slate-900 text-cyan-300 font-mono font-bold text-sm px-3 py-1 rounded-md w-full border border-slate-800">
                  Fórmula: {product.chemicalFormula}
                </span>
                <p className="text-xs text-slate-500 font-medium">
                  Masa Molecular: <strong className="text-slate-800">{product.molecularWeight}</strong>
                </p>
              </div>
            </div>

            {/* General Information Column */}
            <div className="md:col-span-2 space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="bg-cyan-100 text-cyan-900 text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-200">
                    {product.category}
                  </span>
                  <span className="bg-slate-100 text-slate-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-slate-200">
                    {product.purityGrade}
                  </span>
                  {product.inStock ? (
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                      ✓ En Stock
                    </span>
                  ) : (
                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                      Sobre Pedido
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {product.name}
                </h3>
                {product.iupacName && (
                  <p className="text-xs font-mono text-slate-500 italic mt-0.5">
                    IUPAC: {product.iupacName}
                  </p>
                )}
              </div>

              {/* Technical Description */}
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed">
                <strong className="text-slate-900 block mb-1 font-semibold">Descripción Técnica del Producto:</strong>
                {product.technicalDescription}
              </div>

              {/* Quick GHS Safety Summary */}
              <div className="bg-red-50/60 p-3 rounded-xl border border-red-200/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-red-600" />
                  <div>
                    <span className="text-xs font-bold text-red-950 block">Clasificación de Seguridad SGA/GHS</span>
                    <span className="text-[11px] text-red-800 font-medium">
                      Palabra de Advertencia: <strong>{product.ghsSignalWord}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {product.ghsPictograms.map((pict, idx) => (
                    <GhsPictogram key={idx} code={pict} size="sm" showLabel />
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-slate-200 flex gap-2">
            <button
              onClick={() => setActiveTab("specs")}
              className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all ${
                activeTab === "specs"
                  ? "border-cyan-600 text-cyan-700 bg-cyan-50/50"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Propiedades Físico-Químicas
            </button>
            <button
              onClick={() => setActiveTab("safety")}
              className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all ${
                activeTab === "safety"
                  ? "border-cyan-600 text-cyan-700 bg-cyan-50/50"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Seguridad, HDS & Almacenamiento
            </button>
            <button
              onClick={() => setActiveTab("applications")}
              className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all ${
                activeTab === "applications"
                  ? "border-cyan-600 text-cyan-700 bg-cyan-50/50"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Aplicaciones Industriales & Lab
            </button>
          </div>

          {/* Tab 1: Physical & Chemical Properties Table */}
          {activeTab === "specs" && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Atom className="w-4 h-4 text-cyan-600" /> Hoja de Especificaciones Físico-Químicas
              </h4>

              <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                <table className="w-full text-xs text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-slate-100 bg-slate-50/80">
                      <td className="p-3 font-semibold text-slate-600 w-1/3">Aspecto Físico / Estado</td>
                      <td className="p-3 font-medium text-slate-900">{product.physicalProperties.appearance}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="p-3 font-semibold text-slate-600">Densidad Absoluta</td>
                      <td className="p-3 font-mono font-medium text-slate-900">{product.physicalProperties.density}</td>
                    </tr>
                    <tr className="border-b border-slate-100 bg-slate-50/80">
                      <td className="p-3 font-semibold text-slate-600">Punto de Ebullición</td>
                      <td className="p-3 font-mono font-medium text-slate-900">{product.physicalProperties.boilingPoint}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="p-3 font-semibold text-slate-600">Punto de Fusión</td>
                      <td className="p-3 font-mono font-medium text-slate-900">{product.physicalProperties.meltingPoint}</td>
                    </tr>
                    <tr className="bg-slate-50/80">
                      <td className="p-3 font-semibold text-slate-600">Solubilidad en Agua / Disolventes</td>
                      <td className="p-3 font-medium text-slate-900">{product.physicalProperties.solubility}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 2: Safety HDS & Storage */}
          {activeTab === "safety" && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-red-600" /> Indicaciones de Peligro y Frases de Seguridad (SGA/GHS)
              </h4>

              {/* Hazard Statements H-Phrases */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-slate-900 block">Frases de Peligro (Indicaciones H):</span>
                <ul className="space-y-1">
                  {product.hazardStatements.map((h, i) => (
                    <li key={i} className="text-xs text-red-700 font-medium flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Precautionary Statements P-Phrases */}
              {product.precautionaryStatements && product.precautionaryStatements.length > 0 && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-slate-900 block">Consejos de Prudencia (Frases P):</span>
                  <ul className="space-y-1">
                    {product.precautionaryStatements.map((p, i) => (
                      <li key={i} className="text-xs text-slate-700 font-medium flex items-start gap-2">
                        <span className="text-cyan-600 font-bold">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Storage Conditions */}
              <div className="bg-amber-50/80 p-4 rounded-xl border border-amber-200 space-y-1 text-xs">
                <span className="font-bold text-amber-950 block">Condiciones Recomendadas de Almacenamiento:</span>
                <p className="text-amber-900 leading-relaxed">{product.storageConditions}</p>
              </div>
            </div>
          )}

          {/* Tab 3: Applications */}
          {activeTab === "applications" && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-4 h-4 text-emerald-600" /> Aplicaciones e Industrias Clave
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.applications.map((app, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{app}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Packaging Selector & Quote Builder Section */}
          <div className="bg-slate-900 text-white p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-4">
            <h4 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
              <Package className="w-4 h-4 text-cyan-400" /> Selección de Presentación y Solicitud de Cotización
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              
              {/* Packaging Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Presentación de Empaque:
                </label>
                <select
                  value={selectedPackagingIndex}
                  onChange={(e) => setSelectedPackagingIndex(Number(e.target.value))}
                  className="w-full bg-slate-800 text-white text-xs font-medium border border-slate-700 rounded-lg p-2.5 focus:outline-none focus:border-cyan-400 cursor-pointer"
                >
                  {product.packagingOptions.map((opt, i) => (
                    <option key={opt.id} value={i}>
                      {opt.label} ({formatPrice(opt.priceUSD, currency)})
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Cantidad de Unidades:
                </label>
                <div className="flex items-center bg-slate-800 rounded-lg border border-slate-700 p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-md bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center text-sm"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-transparent text-center font-bold text-sm text-white focus:outline-none"
                  />
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded-md bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center text-sm"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total Price & Add Button */}
              <div>
                <div className="text-right mb-1">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Cotizado:</span>
                  <span className="text-xl font-black text-emerald-400">
                    {formatPrice(totalPriceUSD, currency)}
                  </span>
                </div>

                <button
                  onClick={handleAdd}
                  className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2 ${
                    added
                      ? "bg-emerald-500 text-white"
                      : "bg-cyan-500 hover:bg-cyan-400 text-slate-950"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" /> ¡Agregado a la Cotización!
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" /> Agregar a Cotización
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
