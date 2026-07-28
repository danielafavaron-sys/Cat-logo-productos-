import React from "react";
import { Filter, RotateCcw, Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { ChemicalCategory, FilterState, PurityGrade } from "../types";

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  totalResults: number;
}

const CATEGORIES: ChemicalCategory[] = [
  "Todos",
  "Reactivos de Laboratorio",
  "Disolventes Orgánicos",
  "Ácidos y Bases",
  "Sales e Inorgánicos",
  "Estándares Analíticos",
  "Surfactantes",
  "Químicos Industriales"
];

const PURITY_GRADES: PurityGrade[] = [
  "Todos",
  "Analítico AR",
  "Grado HPLC",
  "Farmacéutico USP",
  "Industrial / Técnico"
];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  totalResults
}) => {
  const handleReset = () => {
    onFilterChange({
      search: "",
      category: "Todos",
      purityGrade: "Todos",
      maxPrice: 100,
      sortBy: "featured",
      inStockOnly: false
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-5 sticky top-20">
      
      {/* Title Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-cyan-600" />
          <h3 className="font-bold text-slate-900 text-sm">Filtros del Catálogo</h3>
        </div>

        <button
          onClick={handleReset}
          className="text-slate-400 hover:text-cyan-700 text-xs font-semibold flex items-center gap-1 transition-colors"
          title="Restablecer filtros"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Limpiar
        </button>
      </div>

      {/* Categories Filter List */}
      <div>
        <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
          Categoría Quimica:
        </label>
        <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilterChange({ ...filters, category: cat })}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center justify-between ${
                filters.category === cat
                  ? "bg-slate-900 text-cyan-300 font-bold shadow-2xs"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <span>{cat}</span>
              {filters.category === cat && (
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Purity Grade Filter */}
      <div className="pt-3 border-t border-slate-100">
        <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
          Grado de Pureza:
        </label>
        <select
          value={filters.purityGrade}
          onChange={(e) => onFilterChange({ ...filters, purityGrade: e.target.value as PurityGrade })}
          className="w-full text-xs bg-slate-50 text-slate-800 font-medium border border-slate-300 rounded-lg p-2 focus:outline-none focus:border-cyan-500"
        >
          {PURITY_GRADES.map((grade) => (
            <option key={grade} value={grade}>
              {grade}
            </option>
          ))}
        </select>
      </div>

      {/* Max Price Slider */}
      <div className="pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="font-bold uppercase text-slate-500 tracking-wider">
            Precio Máximo Base:
          </span>
          <span className="font-extrabold text-slate-900">
            ${filters.maxPrice} USD
          </span>
        </div>
        <input
          type="range"
          min={10}
          max={150}
          step={5}
          value={filters.maxPrice}
          onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-cyan-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
          <span>$10 USD</span>
          <span>$150 USD</span>
        </div>
      </div>

      {/* Sort By Filter */}
      <div className="pt-3 border-t border-slate-100">
        <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2 flex items-center gap-1">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" /> Ordenar Por:
        </label>
        <select
          value={filters.sortBy}
          onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as any })}
          className="w-full text-xs bg-slate-50 text-slate-800 font-medium border border-slate-300 rounded-lg p-2 focus:outline-none focus:border-cyan-500 cursor-pointer"
        >
          <option value="featured">Destacados Primero</option>
          <option value="price-asc">Precio: Menor a Mayor</option>
          <option value="price-desc">Precio: Mayor a Menor</option>
          <option value="name">Nombre Alfabético (A-Z)</option>
        </select>
      </div>

      {/* In Stock Only Checkbox */}
      <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
        <input
          type="checkbox"
          id="inStockCheck"
          checked={filters.inStockOnly}
          onChange={(e) => onFilterChange({ ...filters, inStockOnly: e.target.checked })}
          className="rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
        />
        <label htmlFor="inStockCheck" className="text-xs font-medium text-slate-700 cursor-pointer">
          Mostrar solo productos en stock inmediato
        </label>
      </div>

      {/* Result Counter Badge */}
      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
        <span className="text-xs font-bold text-slate-700">
          Encontrados: <strong className="text-cyan-700 text-sm">{totalResults}</strong> productos
        </span>
      </div>

    </div>
  );
};
