import React, { useState, useMemo } from "react";
import { 
  FlaskConical, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Search, 
  Plus, 
  SlidersHorizontal,
  PackageCheck,
  FileCheck2,
  Building,
  HelpCircle,
  X
} from "lucide-react";
import { CHEMICAL_PRODUCTS } from "./data/chemicals";
import { 
  ChemicalProduct, 
  CartItem, 
  Currency, 
  FilterState, 
  ChemicalCategory 
} from "./types";
import { Navbar } from "./components/Navbar";
import { ProductCard } from "./components/ProductCard";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { AiChemicalLookupModal } from "./components/AiChemicalLookupModal";
import { QuoteDrawer } from "./components/QuoteDrawer";
import { ChemicalCompatibilityGuide } from "./components/ChemicalCompatibilityGuide";
import { FilterSidebar } from "./components/FilterSidebar";

export default function App() {
  // App state
  const [products, setProducts] = useState<ChemicalProduct[]>(CHEMICAL_PRODUCTS);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // Modals state
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<ChemicalProduct | null>(null);
  const [isAiLookupOpen, setIsAiLookupOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSafetyGuideOpen, setIsSafetyGuideOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filter state
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: "Todos",
    purityGrade: "Todos",
    maxPrice: 150,
    sortBy: "featured",
    inStockOnly: false
  });

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      // Search match
      const query = filters.search.toLowerCase().trim();
      if (query) {
        const nameMatch = prod.name.toLowerCase().includes(query);
        const formulaMatch = prod.chemicalFormula.toLowerCase().includes(query);
        const casMatch = prod.casNumber.toLowerCase().includes(query);
        const skuMatch = prod.referenceSKU.toLowerCase().includes(query);
        const descMatch = prod.technicalDescription.toLowerCase().includes(query);
        if (!nameMatch && !formulaMatch && !casMatch && !skuMatch && !descMatch) {
          return false;
        }
      }

      // Category match
      if (filters.category !== "Todos" && prod.category !== filters.category) {
        return false;
      }

      // Purity grade match
      if (filters.purityGrade !== "Todos") {
        if (!prod.purityGrade.toLowerCase().includes(filters.purityGrade.toLowerCase())) {
          return false;
        }
      }

      // Max price match
      if (prod.basePriceUSD > filters.maxPrice) {
        return false;
      }

      // In stock match
      if (filters.inStockOnly && !prod.inStock) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === "price-asc") return a.basePriceUSD - b.basePriceUSD;
      if (filters.sortBy === "price-desc") return b.basePriceUSD - a.basePriceUSD;
      if (filters.sortBy === "name") return a.name.localeCompare(b.name);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [products, filters]);

  // Cart operations
  const handleAddToCart = (
    product: ChemicalProduct, 
    packagingLabel: string, 
    priceUSD: number, 
    quantity: number = 1
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.packagingLabel === packagingLabel
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prev,
        {
          id: `cart-item-${Date.now()}-${Math.random()}`,
          product,
          packagingLabel,
          quantity,
          unitPriceUSD: priceUSD
        }
      ];
    });
  };

  const handleUpdateCartQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Add dynamic AI-generated product to catalog
  const handleAddGeneratedProduct = (newProduct: ChemicalProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    // Also add to cart automatically
    handleAddToCart(newProduct, newProduct.packagingOptions[0].label, newProduct.basePriceUSD, 1);
  };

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

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col antialiased">
      
      {/* Header Navigation */}
      <Navbar
        currency={currency}
        onCurrencyChange={setCurrency}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAiLookup={() => setIsAiLookupOpen(true)}
        onOpenSafetyGuide={() => setIsSafetyGuideOpen(true)}
        searchTerm={filters.search}
        onSearchChange={(s) => setFilters((prev) => ({ ...prev, search: s }))}
      />

      {/* Hero Welcome & Value Proposition Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950 text-white py-8 px-4 sm:px-6 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-semibold px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Catálogo Técnico de Reactivos & Sustancias Químicas</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Gama Completa de Productos Químicos con Precios, CAS y Fichas SGA
            </h2>
            
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Consulte especificaciones técnicas, números CAS, fórmulas moleculares, pictogramas de seguridad GHS y precios de lista para reactivos analíticos, disolventes y químicos industriales.
            </p>

            {/* Quick Value Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <span className="flex items-center gap-1.5 font-medium">
                <FileCheck2 className="w-4 h-4 text-cyan-400" /> Fichas Técnicas & HDS
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <PackageCheck className="w-4 h-4 text-emerald-400" /> Trazabilidad & Certificado de Análisis (CoA)
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Building className="w-4 h-4 text-amber-400" /> Despacho a Laboratorios e Industrias
              </span>
            </div>
          </div>

          {/* Quick AI Generator Banner Card */}
          <div className="bg-slate-800/80 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-slate-700/80 shadow-xl max-w-sm w-full space-y-3">
            <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>¿Busca una sustancia específica?</span>
            </div>
            <p className="text-xs text-slate-300 leading-normal">
              Utilice nuestro motor con IA para generar la ficha técnica instantánea y precio estimado de cualquier compuesto químico.
            </p>
            <button
              onClick={() => setIsAiLookupOpen(true)}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 border border-cyan-400/30"
            >
              <Search className="w-4 h-4" /> Buscar / Generar Ficha con IA
            </button>
          </div>

        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 w-full space-y-6">
        
        {/* Horizontal Category Quick Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilters((prev) => ({ ...prev, category: cat }))}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                filters.category === cat
                  ? "bg-slate-900 text-cyan-300 border-slate-800 shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Mobile Filter Toggle Button */}
        <div className="lg:hidden flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
          <span className="text-xs font-bold text-slate-700">
            {filteredProducts.length} productos químicos encontrados
          </span>
          <button
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="px-3 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg flex items-center gap-1.5"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{isMobileFilterOpen ? "Ocultar Filtros" : "Mostrar Filtros"}</span>
          </button>
        </div>

        {/* Mobile Filter Panel */}
        {isMobileFilterOpen && (
          <div className="lg:hidden">
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              totalResults={filteredProducts.length}
            />
          </div>
        )}

        {/* Grid Layout: Left Sidebar + Right Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          
          {/* Desktop Filter Sidebar Column */}
          <div className="hidden lg:block lg:col-span-1">
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              totalResults={filteredProducts.length}
            />
          </div>

          {/* Products Grid Column */}
          <div className="lg:col-span-3 space-y-4">
            
            {/* Results Count Header */}
            <div className="flex items-center justify-between text-xs text-slate-600 bg-white px-4 py-2.5 rounded-xl border border-slate-200">
              <span>
                Mostrando <strong className="text-slate-900">{filteredProducts.length}</strong> de{" "}
                <strong className="text-slate-900">{products.length}</strong> productos químicos
              </span>

              {filters.search && (
                <span className="bg-cyan-50 text-cyan-900 px-2 py-0.5 rounded font-medium border border-cyan-200">
                  Filtro de búsqueda: "{filters.search}"
                </span>
              )}
            </div>

            {/* Empty Results State */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
                <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                  <FlaskConical className="w-8 h-8 text-slate-300" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    No se encontraron productos químicos con los filtros seleccionados
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    Intente buscar con otro nombre, CAS, o utilice nuestro generador de fichas con IA para agregar la sustancia.
                  </p>
                </div>
                <button
                  onClick={() => setIsAiLookupOpen(true)}
                  className="px-4 py-2 bg-cyan-600 text-white text-xs font-bold rounded-xl hover:bg-cyan-500 inline-flex items-center gap-2 shadow-xs"
                >
                  <Sparkles className="w-4 h-4" /> Buscar o Generar Ficha con IA
                </button>
              </div>
            ) : (
              /* Product Cards Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    currency={currency}
                    onOpenDetail={(p) => setSelectedProductForDetail(p)}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 px-4 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-600 flex items-center justify-center text-white font-bold">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-200 text-sm">
                ChemCatalog — Catálogo de Productos Químicos
              </p>
              <p className="text-[11px] text-slate-500">
                Información técnica, precios de referencia y hojas de seguridad de laboratorio e industria.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400 text-[11px]">
            <button onClick={() => setIsSafetyGuideOpen(true)} className="hover:text-cyan-400">
              Guía SGA / GHS
            </button>
            <span>•</span>
            <button onClick={() => setIsAiLookupOpen(true)} className="hover:text-cyan-400">
              Consulta Técnica IA
            </button>
            <span>•</span>
            <span>Certificados de Análisis (CoA)</span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProductForDetail}
        currency={currency}
        onClose={() => setSelectedProductForDetail(null)}
        onAddToCart={handleAddToCart}
      />

      <AiChemicalLookupModal
        isOpen={isAiLookupOpen}
        currency={currency}
        onClose={() => setIsAiLookupOpen(false)}
        onAddGeneratedProduct={handleAddGeneratedProduct}
      />

      <QuoteDrawer
        isOpen={isCartOpen}
        cartItems={cartItems}
        currency={currency}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />

      <ChemicalCompatibilityGuide
        isOpen={isSafetyGuideOpen}
        onClose={() => setIsSafetyGuideOpen(false)}
      />

    </div>
  );
}
