import React from "react";
import { 
  FlaskConical, 
  Sparkles, 
  FileText, 
  ShoppingCart, 
  Search, 
  ShieldCheck,
  Building2
} from "lucide-react";
import { Currency } from "../types";

interface NavbarProps {
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAiLookup: () => void;
  onOpenSafetyGuide: () => void;
  searchTerm: string;
  onSearchChange: (s: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currency,
  onCurrencyChange,
  cartCount,
  onOpenCart,
  onOpenAiLookup,
  onOpenSafetyGuide,
  searchTerm,
  onSearchChange
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900 text-white shadow-md border-b border-slate-800">
      {/* Top Announcement Bar */}
      <div className="bg-slate-950 text-slate-300 text-xs py-1.5 px-4 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" /> Fichas Técnicas & HDS Actualizadas SGA / GHS
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-400">
              Certificados de Análisis (CoA) y Trazabilidad NIST disponibles
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenSafetyGuide} 
              className="hover:text-cyan-400 transition-colors flex items-center gap-1 underline underline-offset-2"
            >
              Matriz de Incompatibilidad Química
            </button>
            <span className="text-slate-600">|</span>
            <div className="flex items-center gap-1 text-slate-400">
              <Building2 className="w-3.5 h-3.5" /> Venta Industrial y Laboratorios
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-cyan-950/50">
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  ChemCatalog
                </h1>
                <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full">
                  Químicos & Reactivos
                </span>
              </div>
              <p className="text-xs text-slate-400 font-normal hidden sm:block">
                Catálogo Técnico con Precios, CAS y Fichas SGA
              </p>
            </div>
          </div>

          {/* Quick Search Field in Navbar */}
          <div className="hidden lg:flex flex-1 max-w-md mx-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por nombre, fórmula (ej. H2SO4), o CAS..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-slate-800/90 text-slate-100 placeholder-slate-400 text-sm rounded-lg pl-9 pr-4 py-2 border border-slate-700 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            />
            {searchTerm && (
              <button 
                onClick={() => onSearchChange("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs bg-slate-700 hover:bg-slate-600 rounded-full w-4 h-4 flex items-center justify-center"
              >
                ✕
              </button>
            )}
          </div>

          {/* Action Tools & Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* AI Technical Lookup Trigger */}
            <button
              onClick={onOpenAiLookup}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white text-xs sm:text-sm font-medium shadow-md shadow-cyan-950/40 transition-all active:scale-95 border border-cyan-400/30"
              title="Generar Ficha Técnica de cualquier químico con IA"
            >
              <Sparkles className="w-4 h-4 text-cyan-200 animate-pulse" />
              <span className="hidden sm:inline">Buscar / Crear con IA</span>
              <span className="sm:hidden">IA</span>
            </button>

            {/* Currency Selector */}
            <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700">
              {(["USD", "COP", "EUR"] as Currency[]).map((curr) => (
                <button
                  key={curr}
                  onClick={() => onCurrencyChange(curr)}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-all ${
                    currency === curr
                      ? "bg-cyan-600 text-white shadow-xs"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>

            {/* Quote Request Cart Drawer Trigger */}
            <button
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-all shadow-md shadow-emerald-950/40 active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Cotización</span>
              {cartCount > 0 && (
                <span className="bg-white text-emerald-900 text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center -mr-1">
                  {cartCount}
                </span>
              )}
            </button>

          </div>
        </div>

        {/* Mobile Search Bar Row */}
        <div className="mt-3 lg:hidden relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar químico, CAS o fórmula (ej. H2SO4)..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-slate-800 text-slate-100 placeholder-slate-400 text-sm rounded-lg pl-9 pr-4 py-2 border border-slate-700 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>
    </header>
  );
};
