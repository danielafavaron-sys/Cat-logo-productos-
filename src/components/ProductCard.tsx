import React, { useState } from "react";
import { 
  FileText, 
  Plus, 
  Check, 
  FlaskConical, 
  Package, 
  Info,
  ShieldAlert
} from "lucide-react";
import { ChemicalProduct, Currency } from "../types";
import { formatPrice } from "../utils/currency";
import { GhsPictogram } from "./GhsPictogram";

interface ProductCardProps {
  product: ChemicalProduct;
  currency: Currency;
  onOpenDetail: (product: ChemicalProduct) => void;
  onAddToCart: (product: ChemicalProduct, packagingLabel: string, priceUSD: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  onOpenDetail,
  onAddToCart
}) => {
  const [selectedPackagingIndex, setSelectedPackagingIndex] = useState(0);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [imageError, setImageError] = useState(false);

  const selectedPackaging = product.packagingOptions[selectedPackagingIndex] || product.packagingOptions[0];
  const calculatedPriceUSD = selectedPackaging.priceUSD;

  const handleAdd = () => {
    onAddToCart(product, selectedPackaging.label, calculatedPriceUSD);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1600);
  };

  return (
    <div className="group bg-white rounded-xl border border-slate-200 hover:border-cyan-500/50 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
      
      {/* Top Banner & Image Container */}
      <div className="relative bg-slate-50 aspect-4/3 overflow-hidden border-b border-slate-100">
        
        {/* Category & Featured Badge */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-wrap items-center gap-1.5">
          <span className="bg-slate-900/85 backdrop-blur-xs text-slate-100 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-slate-700">
            {product.category}
          </span>
          {product.featured && (
            <span className="bg-amber-500 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow-xs">
              Destacado
            </span>
          )}
        </div>

        {/* Reference SKU Tag */}
        <div className="absolute top-2.5 right-2.5 z-10">
          <span className="bg-white/90 backdrop-blur-xs text-slate-700 font-mono text-[11px] font-bold px-2 py-0.5 rounded-md border border-slate-200 shadow-2xs">
            {product.referenceSKU}
          </span>
        </div>

        {/* Chemical Product Image */}
        {!imageError ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            onError={() => setImageError(true)}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-4">
            <FlaskConical className="w-12 h-12 text-slate-300 mb-1" />
            <span className="text-xs font-medium text-slate-500">Reactivo Químico</span>
          </div>
        )}

        {/* Chemical Formula Overlay Tag */}
        <div className="absolute bottom-2 left-2 z-10 bg-cyan-950/90 text-cyan-200 backdrop-blur-xs font-mono font-bold text-xs px-2.5 py-1 rounded-md border border-cyan-700/50 shadow-xs">
          {product.chemicalFormula}
        </div>

        {/* CAS Number Tag */}
        <div className="absolute bottom-2 right-2 z-10 bg-slate-900/90 text-slate-200 font-mono text-xs px-2 py-1 rounded-md border border-slate-700">
          CAS: {product.casNumber}
        </div>
      </div>

      {/* Product Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        
        <div>
          {/* Product Name */}
          <h3 
            onClick={() => onOpenDetail(product)}
            className="text-base font-bold text-slate-900 hover:text-cyan-700 transition-colors cursor-pointer line-clamp-1"
            title={product.name}
          >
            {product.name}
          </h3>

          {/* IUPAC Name or Subtitle */}
          {product.iupacName && (
            <p className="text-xs text-slate-500 italic line-clamp-1 font-mono">
              {product.iupacName}
            </p>
          )}

          {/* Grade & Molecular Weight Pill */}
          <div className="flex flex-wrap items-center gap-2 mt-2 text-xs">
            <span className="bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded border border-slate-200">
              Grado: <strong className="text-slate-900">{product.purityGrade}</strong>
            </span>
            <span className="text-slate-500 text-[11px] font-mono">
              MW: {product.molecularWeight}
            </span>
          </div>

          {/* Brief Technical Description */}
          <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
            {product.technicalDescription}
          </p>
        </div>

        {/* GHS Safety Pictograms Row */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mr-1">
              SGA:
            </span>
            {product.ghsPictograms.length > 0 && product.ghsPictograms[0] !== "none" ? (
              <div className="flex items-center gap-1">
                {product.ghsPictograms.slice(0, 3).map((pictogram, idx) => (
                  <GhsPictogram key={idx} code={pictogram} size="sm" />
                ))}
                {product.ghsPictograms.length > 3 && (
                  <span className="text-[10px] text-slate-500 font-bold ml-1">
                    +{product.ghsPictograms.length - 3}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-[11px] text-emerald-600 font-medium">Sin clasificación de riesgo</span>
            )}
          </div>

          {product.ghsSignalWord && product.ghsSignalWord !== "Sin clasificación" && (
            <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
              product.ghsSignalWord === "Peligro" 
                ? "bg-red-100 text-red-800 border border-red-200" 
                : "bg-amber-100 text-amber-800 border border-amber-200"
            }`}>
              {product.ghsSignalWord}
            </span>
          )}
        </div>

        {/* Presentation Packaging Selector */}
        <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/80">
          <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Package className="w-3 h-3 text-slate-500" /> Presentación / Empaque:
            </span>
          </label>
          <select
            value={selectedPackagingIndex}
            onChange={(e) => setSelectedPackagingIndex(Number(e.target.value))}
            className="w-full text-xs bg-white text-slate-800 font-medium border border-slate-300 rounded-md py-1.5 px-2 focus:outline-none focus:border-cyan-500 cursor-pointer"
          >
            {product.packagingOptions.map((opt, idx) => (
              <option key={opt.id} value={idx}>
                {opt.label} — {formatPrice(opt.priceUSD, currency)}
              </option>
            ))}
          </select>
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-2 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              Precio Estimado:
            </span>
            <span className="text-lg font-extrabold text-slate-900 tracking-tight">
              {formatPrice(calculatedPriceUSD, currency)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* View Full Specs Modal Button */}
            <button
              onClick={() => onOpenDetail(product)}
              className="p-2 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200"
              title="Ver Ficha Técnica y Hoja de Seguridad (HDS)"
            >
              <FileText className="w-4 h-4 text-slate-700" />
            </button>

            {/* Add to Quote Button */}
            <button
              onClick={handleAdd}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-semibold text-xs transition-all shadow-xs active:scale-95 ${
                addedSuccess
                  ? "bg-emerald-600 text-white"
                  : "bg-cyan-600 hover:bg-cyan-700 text-white"
              }`}
            >
              {addedSuccess ? (
                <>
                  <Check className="w-4 h-4" /> ¡Agregado!
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" /> Cotizar
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
