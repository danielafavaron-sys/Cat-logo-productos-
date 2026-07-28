import React from "react";
import { 
  Flame, 
  Skull, 
  Zap, 
  AlertTriangle, 
  Activity, 
  ShieldAlert, 
  TreePine, 
  HelpCircle,
  Biohazard,
  Sun
} from "lucide-react";

interface GhsPictogramProps {
  code: string;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export const GHS_INFO: Record<string, { label: string; description: string; icon: React.ReactNode }> = {
  flammable: {
    label: "Inflamable",
    description: "Gases, aerosoles, líquidos o sólidos inflamables que pueden arder con calor o llama.",
    icon: <Flame className="w-5 h-5 text-red-600" />
  },
  corrosive: {
    label: "Corrosivo",
    description: "Sustancia que provoca quemaduras graves en la piel, daños oculares o corrosión en metales.",
    icon: <Zap className="w-5 h-5 text-red-600" />
  },
  toxic: {
    label: "Tóxico Agudo",
    description: "Sustancia muy tóxica o mortal si se ingiere, inhala o entra en contacto con la piel.",
    icon: <Skull className="w-5 h-5 text-red-600" />
  },
  oxidizing: {
    label: "Comburente / Oxidante",
    description: "Sustancia que puede provocar o agravar un incendio o explosión al reaccionar con combustibles.",
    icon: <Sun className="w-5 h-5 text-red-600" />
  },
  "health-hazard": {
    label: "Peligro para la salud",
    description: "Peligro mutagénico, carcinógeno, toxicidad para la reproducción o toxicidad específica de órganos.",
    icon: <Activity className="w-5 h-5 text-red-600" />
  },
  environmental: {
    label: "Peligro Ambiental",
    description: "Tóxico para los organismos acuáticos con efectos nocivos a largo plazo en el medio ambiente.",
    icon: <TreePine className="w-5 h-5 text-red-600" />
  },
  irritant: {
    label: "Atención / Irritante",
    description: "Irritación cutánea u ocular, sensibilización alérgica, somnolencia o efectos tóxicos leves.",
    icon: <AlertTriangle className="w-5 h-5 text-red-600" />
  },
  biohazard: {
    label: "Riesgo Biológico",
    description: "Contiene agentes patógenos o biológicos potencialmente infecciosos.",
    icon: <Biohazard className="w-5 h-5 text-red-600" />
  },
  none: {
    label: "Sin Peligro SGA",
    description: "Producto no clasificado como peligroso según las pautas estándar del SGA/GHS.",
    icon: <ShieldAlert className="w-5 h-5 text-slate-400" />
  }
};

export const GhsPictogram: React.FC<GhsPictogramProps> = ({ code, size = "md", showLabel = false }) => {
  const info = GHS_INFO[code] || {
    label: code,
    description: "Símbolo de seguridad del SGA",
    icon: <HelpCircle className="w-5 h-5 text-slate-500" />
  };

  if (code === "none") {
    if (!showLabel) return null;
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
        Sin peligro clasificado SGA
      </span>
    );
  }

  const dimensionClasses = {
    sm: "w-7 h-7 text-xs",
    md: "w-9 h-9 text-sm",
    lg: "w-12 h-12 text-base"
  }[size];

  return (
    <div className="group relative inline-flex flex-col items-center">
      {/* Diamond Red Border Frame GHS Standard */}
      <div 
        className={`${dimensionClasses} flex items-center justify-center bg-white border-2 border-red-600 rotate-45 rounded-sm shadow-xs transition-transform group-hover:scale-105 my-1 mx-1.5`}
        title={`${info.label}: ${info.description}`}
      >
        <div className="-rotate-45 flex items-center justify-center">
          {info.icon}
        </div>
      </div>

      {showLabel && (
        <span className="text-[10px] font-semibold text-slate-700 mt-1 text-center max-w-[80px]">
          {info.label}
        </span>
      )}

      {/* Tooltip on Hover */}
      <div className="pointer-events-none absolute bottom-full mb-2 hidden group-hover:block z-30 w-48 p-2 text-xs text-white bg-slate-900/95 rounded-lg shadow-xl backdrop-blur-xs">
        <p className="font-bold text-red-300">{info.label}</p>
        <p className="text-[11px] leading-tight text-slate-200 mt-0.5">{info.description}</p>
      </div>
    </div>
  );
};
