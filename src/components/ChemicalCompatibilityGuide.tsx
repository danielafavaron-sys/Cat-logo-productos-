import React from "react";
import { X, ShieldAlert, AlertTriangle, CheckCircle, Flame, Zap, Droplet, Sun } from "lucide-react";

interface ChemicalCompatibilityGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChemicalCompatibilityGuide: React.FC<ChemicalCompatibilityGuideProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const storageClasses = [
    {
      group: "Ácidos Inorgánicos Fuertes (ej. H₂SO₄, HCl, HNO₃)",
      color: "bg-red-50 border-red-200 text-red-900",
      icon: <Zap className="w-4 h-4 text-red-600" />,
      doNotStoreWith: "Bases fuertes (NaOH), metales reactivos, disolventes inflamables y cianuros/sulfuros.",
      rules: "Almacenar en gabinetes exclusivos para corrosivos con bandejas secundarias anti-derrame de polipropileno."
    },
    {
      group: "Bases & Alcalis Fuertes (ej. NaOH, KOH, NH₄OH)",
      color: "bg-blue-50 border-blue-200 text-blue-900",
      icon: <Droplet className="w-4 h-4 text-blue-600" />,
      doNotStoreWith: "Ácidos concentrados, halógenos orgánicos, nitratos y metales como aluminio o zinc.",
      rules: "Separar físicamente de los ácidos. Mantener en gabinetes plásticos secos a prueba de CO₂."
    },
    {
      group: "Líquidos Inflamables (ej. Acetona, Metanol, Ethanol, Xileno)",
      color: "bg-amber-50 border-amber-200 text-amber-900",
      icon: <Flame className="w-4 h-4 text-amber-600" />,
      doNotStoreWith: "Agentes oxidantes (H₂O₂, HNO₃, KMnO₄), fuentes de calor o chispas eléctricas.",
      rules: "Almacenar exclusivamente en gabinetes ignífugos RF-90 aislados con ventilación a prueba de explosión."
    },
    {
      group: "Agentes Oxidantes / Comburentes (ej. H₂O₂, AgNO₃, Percloratos)",
      color: "bg-yellow-50 border-yellow-200 text-yellow-900",
      icon: <Sun className="w-4 h-4 text-yellow-600" />,
      doNotStoreWith: "Materiales orgánicos, disolventes combustibles, polvos metálicos y reductores.",
      rules: "Almacenar en bodegas frescas separadas de combustibles orgánicos."
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600/30 border border-red-500/40 flex items-center justify-center text-red-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Guía de Incompatibilidad y Almacenamiento Seguro SGA
              </h3>
              <p className="text-xs text-slate-400">
                Normativa técnica de segregación química para laboratorios e industria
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

        {/* Content Body */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 font-medium flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Regla de Oro de Seguridad Química:</strong> Nunca almacene productos químicos por orden alfabético simple. La segregación debe realizarse estrictamente por clase de peligro SGA/GHS y compatibilidad de reactividad.
            </div>
          </div>

          <div className="space-y-3">
            {storageClasses.map((item, idx) => (
              <div key={idx} className={`p-4 rounded-xl border ${item.color} space-y-1.5`}>
                <div className="flex items-center gap-2 font-bold text-sm">
                  {item.icon}
                  <span>{item.group}</span>
                </div>
                <p className="text-slate-800 font-medium">
                  🚫 <strong>Incompatible con:</strong> {item.doNotStoreWith}
                </p>
                <p className="text-slate-700 text-[11px]">
                  ✅ <strong>Condición de Seguridad:</strong> {item.rules}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 text-xs"
            >
              Entendido / Cerrar Guía
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
