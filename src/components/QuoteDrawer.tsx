import React, { useState } from "react";
import { 
  X, 
  Trash2, 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  Download, 
  Send, 
  Check, 
  ShoppingCart,
  Receipt,
  Copy
} from "lucide-react";
import { CartItem, Currency, QuoteRequestForm } from "../types";
import { formatPrice } from "../utils/currency";

interface QuoteDrawerProps {
  isOpen: boolean;
  cartItems: CartItem[];
  currency: Currency;
  onClose: () => void;
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const QuoteDrawer: React.FC<QuoteDrawerProps> = ({
  isOpen,
  cartItems,
  currency,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState<QuoteRequestForm>({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    cityCountry: "",
    taxId: "",
    deliveryAddress: "",
    notes: ""
  });

  const [applyTax, setApplyTax] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const subtotalUSD = cartItems.reduce((acc, item) => acc + item.unitPriceUSD * item.quantity, 0);
  const taxUSD = applyTax ? subtotalUSD * 0.19 : 0;
  const totalUSD = subtotalUSD + taxUSD;

  const handleInputChange = (field: keyof QuoteRequestForm, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const generateQuoteSummaryText = () => {
    let text = `=================================================\n`;
    text += `   SOLICITUD DE COTIZACIÓN DE PRODUCTOS QUÍMICOS   \n`;
    text += `=================================================\n`;
    text += `Fecha: ${new Date().toLocaleDateString("es-ES")}\n`;
    text += `Empresa: ${formData.companyName || "N/A"}\n`;
    text += `Contacto: ${formData.contactName || "N/A"}\n`;
    text += `NIT/Tax ID: ${formData.taxId || "N/A"}\n`;
    text += `Email: ${formData.email || "N/A"} | Tel: ${formData.phone || "N/A"}\n`;
    text += `Ciudad/Dirección: ${formData.cityCountry} - ${formData.deliveryAddress}\n\n`;
    text += `PRODUCTOS SOLICITADOS:\n`;
    text += `-------------------------------------------------\n`;
    cartItems.forEach((item, idx) => {
      text += `${idx + 1}. ${item.product.name} (${item.product.chemicalFormula})\n`;
      text += `   Ref: ${item.product.referenceSKU} | CAS: ${item.product.casNumber}\n`;
      text += `   Presentación: ${item.packagingLabel}\n`;
      text += `   Cantidad: ${item.quantity}  | Precio Unit: ${formatPrice(item.unitPriceUSD, currency)}\n`;
      text += `   Subtotal: ${formatPrice(item.unitPriceUSD * item.quantity, currency)}\n\n`;
    });
    text += `-------------------------------------------------\n`;
    text += `Subtotal: ${formatPrice(subtotalUSD, currency)}\n`;
    if (applyTax) text += `IVA (19%): ${formatPrice(taxUSD, currency)}\n`;
    text += `TOTAL COTIZADO: ${formatPrice(totalUSD, currency)}\n`;
    text += `=================================================\n`;
    if (formData.notes) text += `Notas adicionales: ${formData.notes}\n`;
    return text;
  };

  const handleCopyQuote = () => {
    const summary = generateQuoteSummaryText();
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/80 backdrop-blur-xs flex justify-end">
      <div 
        className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/30 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Cotizador de Productos Químicos
              </h3>
              <p className="text-xs text-slate-400">
                {cartItems.length} {cartItems.length === 1 ? "producto seleccionado" : "productos seleccionados"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6 flex-1">
          
          {submitted ? (
            /* Order Submitted Success View */
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">
                ¡Solicitud de Cotización Generada con Éxito!
              </h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Su requerimiento técnico ha sido procesado. Se ha preparado la hoja de cotización formal con precios de lista y fichas técnicas adjuntas.
              </p>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 max-w-md mx-auto text-left text-xs font-mono text-slate-700 whitespace-pre-wrap max-h-48 overflow-y-auto">
                {generateQuoteSummaryText()}
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleCopyQuote}
                  className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 flex items-center gap-2"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? "¡Copiado al Portapapeles!" : "Copiar Resumen de Cotización"}
                </button>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClearCart();
                    onClose();
                  }}
                  className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-500"
                >
                  Finalizar
                </button>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            /* Empty Cart View */
            <div className="py-16 text-center space-y-3">
              <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <ShoppingCart className="w-8 h-8 text-slate-300" />
              </div>
              <h4 className="text-base font-bold text-slate-800">
                No hay productos en su lista de cotización
              </h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Explore el catálogo de reactivos o utilice el buscador con IA para añadir productos a su requerimiento.
              </p>
            </div>
          ) : (
            /* Cart Items & Form View */
            <>
              {/* Selected Chemical Products List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
                    Reactivos & Productos Seleccionados
                  </h4>
                  <button
                    onClick={onClearCart}
                    className="text-[11px] font-medium text-red-600 hover:underline"
                  >
                    Vaciar Lista
                  </button>
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div 
                      key={item.id}
                      className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 truncate">
                            {item.product.name}
                          </span>
                          <span className="font-mono text-[10px] text-cyan-800 bg-cyan-100 px-1.5 py-0.5 rounded">
                            {item.product.chemicalFormula}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium">
                          {item.packagingLabel} — Ref: {item.product.referenceSKU}
                        </p>
                        <p className="text-[11px] font-bold text-slate-800 mt-0.5">
                          {formatPrice(item.unitPriceUSD, currency)} / unidad
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center bg-white border border-slate-300 rounded-md">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="px-2 py-1 text-slate-600 hover:bg-slate-100 font-bold"
                          >
                            -
                          </button>
                          <span className="px-2.5 font-bold text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="px-2 py-1 text-slate-600 hover:bg-slate-100 font-bold"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                          title="Eliminar producto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Company & Buyer Form */}
              <form onSubmit={handleSubmitOrder} className="space-y-4 pt-4 border-t border-slate-200">
                <h4 className="text-xs font-bold uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-slate-600" /> Datos de la Empresa / Solicitante
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      Nombre de la Empresa / Razón Social: *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="ej. Laboratorios BioQuímicos S.A.S."
                      value={formData.companyName}
                      onChange={(e) => handleInputChange("companyName", e.target.value)}
                      className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      NIT / RUC / Tax ID: *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="ej. 900.123.456-7"
                      value={formData.taxId}
                      onChange={(e) => handleInputChange("taxId", e.target.value)}
                      className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      Persona de Contacto: *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="ej. Ing. Carlos Mendoza"
                      value={formData.contactName}
                      onChange={(e) => handleInputChange("contactName", e.target.value)}
                      className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      Correo Electrónico Corporativo: *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="ej. compras@laboratorio.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      Teléfono / WhatsApp: *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="ej. +57 300 123 4567"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      Ciudad y País de Entrega: *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="ej. Bogotá, Colombia"
                      value={formData.cityCountry}
                      onChange={(e) => handleInputChange("cityCountry", e.target.value)}
                      className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1 text-xs">
                    Dirección Completa de Despacho:
                  </label>
                  <input
                    type="text"
                    placeholder="ej. Av. Calle 26 # 68D-35, Zona Industrial"
                    value={formData.deliveryAddress}
                    onChange={(e) => handleInputChange("deliveryAddress", e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1 text-xs">
                    Observaciones o Especificaciones de Certificado (CoA/HDS):
                  </label>
                  <textarea
                    rows={2}
                    placeholder="ej. Requerimos Certificado de Análisis con lote vigente e inclusión de transporte especializado de sustancias peligrosas."
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>

                {/* Tax Option & Summary Box */}
                <div className="bg-slate-900 text-white p-4 rounded-xl space-y-2 text-xs">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Subtotal Productos:</span>
                    <span className="font-bold">{formatPrice(subtotalUSD, currency)}</span>
                  </div>

                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                      <input
                        type="checkbox"
                        checked={applyTax}
                        onChange={(e) => setApplyTax(e.target.checked)}
                        className="rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-cyan-500"
                      />
                      <span>Aplicar Impuesto IVA (19%)</span>
                    </label>
                    <span className="font-bold">{formatPrice(taxUSD, currency)}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm font-extrabold pt-1 text-emerald-400">
                    <span>TOTAL ESTIMADO COTIZACIÓN:</span>
                    <span className="text-lg">{formatPrice(totalUSD, currency)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
                >
                  <Send className="w-4 h-4" /> Generar y Enviar Solicitud de Cotización
                </button>
              </form>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
