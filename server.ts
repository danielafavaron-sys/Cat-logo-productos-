import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily/safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("La clave de API GEMINI_API_KEY no está configurada.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Health
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Chemical Technical Sheet Search / Lookup Route
app.post("/api/chemical/lookup", async (req, res) => {
  try {
    const { query } = req.body;
    if (!query || typeof query !== "string") {
      return res.status(400).json({ error: "Proporcione el nombre o fórmula del producto químico." });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Proporciona información técnica rigurosa de laboratorio/industrial para el producto químico o reactivo: "${query}".
Responde en idioma ESPAÑOL en formato JSON estructurado según el esquema solicitado.`,
      config: {
        systemInstruction: `Eres un químico experto industrial y especialista en seguridad de laboratorio. Proporcionas fichas técnicas de productos químicos precisas con fórmula, CAS, pureza, precio estimado por presentación estándar, observaciones de seguridad SGA/GHS y descripción técnica clara.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Nombre comercial o químico estándar en español" },
            iupacName: { type: Type.STRING, description: "Nombre IUPAC sistemático" },
            casNumber: { type: Type.STRING, description: "Número CAS (ej. 7664-93-9)" },
            chemicalFormula: { type: Type.STRING, description: "Fórmula química (ej. H2SO4)" },
            molecularWeight: { type: Type.STRING, description: "Masa molecular con unidad g/mol" },
            referenceSKU: { type: Type.STRING, description: "Código de referencia único ej REF-QUI-AI-01" },
            category: { 
              type: Type.STRING, 
              description: "Categoría: 'Reactivos de Laboratorio', 'Disolventes Orgánicos', 'Ácidos y Bases', 'Sales e Inorgánicos', 'Estándares Analíticos', 'Surfactantes', o 'Químicos Industriales'" 
            },
            purityGrade: { type: Type.STRING, description: "Grado de pureza (ej. Grado Analítico AR (≥ 98.0%), HPLC, Industrial, USP)" },
            basePriceUSD: { type: Type.NUMBER, description: "Precio estimado de lista en USD por unidad base" },
            packagingOptions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Presentaciones disponibles (ej. Frasco 1 Litro, Garrafa 2.5 L, Sacos 25 Kg, Tambor 200 L)"
            },
            technicalDescription: { type: Type.STRING, description: "Breve descripción técnica del uso, propiedades químicas y estabilidad" },
            applications: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 a 5 aplicaciones industriales o de investigación principales"
            },
            ghsSignalWord: { type: Type.STRING, description: "'Peligro', 'Atención' o 'Sin clasificación'" },
            ghsPictograms: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de códigos SGA/GHS aplicables: 'inflammable', 'corrosive', 'toxic', 'oxidizing', 'health-hazard', 'environmental', 'irritant', 'none'"
            },
            hazardStatements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Frases H de peligro (ej. H314: Provoca quemaduras graves en la piel)"
            },
            physicalProperties: {
              type: Type.OBJECT,
              properties: {
                appearance: { type: Type.STRING, description: "Aspecto físico (ej. Líquido incoloro denso, Cristales blancos)" },
                density: { type: Type.STRING, description: "Densidad aproximada (ej. 1.84 g/cm³)" },
                boilingPoint: { type: Type.STRING, description: "Punto de ebullición" },
                meltingPoint: { type: Type.STRING, description: "Punto de fusión" },
                solubility: { type: Type.STRING, description: "Solubilidad en agua u otros disolventes" }
              }
            },
            storageConditions: { type: Type.STRING, description: "Condiciones recomendadas de almacenamiento de seguridad" }
          },
          required: [
            "name", "casNumber", "chemicalFormula", "molecularWeight", 
            "referenceSKU", "category", "purityGrade", "basePriceUSD", 
            "technicalDescription", "applications", "ghsPictograms"
          ]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      return res.status(500).json({ error: "No se generó respuesta del modelo para el químico solicitado." });
    }

    const data = JSON.parse(jsonText);
    return res.json({ success: true, data });
  } catch (err: any) {
    console.error("Error in /api/chemical/lookup:", err);
    return res.status(500).json({ 
      error: err.message || "Error al procesar la solicitud del producto químico." 
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
