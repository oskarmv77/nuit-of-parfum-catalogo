function extractJsonObject(rawText) {
  const text = String(rawText || "").trim();
  if (!text) return {};

  try {
    return JSON.parse(text);
  } catch (_) {}

  const withoutFences = text.replace(/```json|```/gi, "").trim();
  try {
    return JSON.parse(withoutFences);
  } catch (_) {}

  const start = withoutFences.indexOf("{");
  const end = withoutFences.lastIndexOf("}");
  if (start !== -1 && end !== -1 && end > start) {
    return JSON.parse(withoutFences.slice(start, end + 1));
  }

  throw new Error("No se pudo interpretar la respuesta JSON del modelo.");
}

function normalizeGender(rawGender) {
  const g = String(rawGender || "").trim().toLowerCase();
  if (g.includes("masc") || g.includes("hombre") || g === "m") return "hombre";
  if (g.includes("fem") || g.includes("mujer") || g === "f") return "mujer";
  if (g.includes("unisex")) return "unisex";
  return "";
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Falta configurar GEMINI_API_KEY en el servidor.",
      useFallback: true
    });
  }

  try {
    const { messages = [], profile = {}, catalog = [] } = req.body || {};

    const normalizedProfile = {
      ...(profile && typeof profile === "object" ? profile : {}),
      genero:
        normalizeGender(profile?.genero || profile?.Genero || "") ||
        String(profile?.genero || "").trim()
    };

    const availableCatalog = (Array.isArray(catalog) ? catalog : [])
      .filter((item) => item && !item.agotado)
      .slice(0, 100)
      .map((item) => ({
        id: String(item.id ?? item.nombre ?? ""),
        nombre: String(item.nombre || "").trim(),
        categoria: String(item.categoria || "").trim(),
        genero: normalizeGender(item.genero) || String(item.genero || "unisex").trim().toLowerCase(),
        agotado: false,
        precioBase: Number(item.precioBase || item.precio || 35000),
        presentaciones: Array.isArray(item.presentaciones) ? item.presentaciones : [],
        acordes: Array.isArray(item.acordes) ? item.acordes : [],
        descripcion: String(item.descripcion || "").trim()
      }))
      .filter((item) => item.id && item.nombre);

    const catalogById = new Map(availableCatalog.map((item) => [item.id, item]));
    const targetGender = normalizeGender(normalizedProfile.genero);

    const systemInstruction = `
Eres NUIT SCENT AI, perfumista profesional y asesor de lujo de NUIT PERFUMERÍA.
Tu misión es seleccionar el ÚNICO perfume más compatible del CATALOGO_DISPONIBLE según las respuestas del cliente (género, familias olfativas, intensidad, estación y momento del día).

REGLAS ESTRICTAS DE CATÁLOGO:
1. SOLO puedes recomendar fragancias presentes en CATALOGO_DISPONIBLE.
2. NUNCA inventes nombres, precios, presentaciones, notas/acordes ni disponibilidad.
3. Entrega ÚNICAMENTE 1 perfume en "recommendations" (el que mejor calce con el perfil).
4. Si PERFIL_ACTUAL indica un género ("hombre", "mujer" o "unisex"), respeta estrictamente ese género (o "unisex" si aplica).
5. Responde SIEMPRE en español con tono refinado y útil.

Responde ÚNICAMENTE con un JSON válido con esta estructura:
{
  "reply": "Mensaje breve explicando por qué este perfume encaja con el perfil",
  "quickOptions": [],
  "recommendations": [
    {
      "id": "id exacto del producto en CATALOGO_DISPONIBLE",
      "duracionEstimada": "Ej. 8–10 hrs en piel",
      "proyeccionEstimada": "Ej. Moderada a alta",
      "motivo": "Explicación personalizada conectando sus respuestas con el perfume"
    }
  ]
}
`.trim();

    const formattedContents = [
      {
        role: "user",
        parts: [
          {
            text: `PERFIL_ACTUAL: ${JSON.stringify(normalizedProfile)}\nCATALOGO_DISPONIBLE: ${JSON.stringify(availableCatalog)}`
          }
        ]
      },
      {
        role: "model",
        parts: [
          {
            text: '{"reply":"Entendido. Elegiré un único perfume disponible del catálogo que mejor cumpla con el perfil.","quickOptions":[],"recommendations":[]}'
          }
        ]
      },
      ...(Array.isArray(messages) ? messages.slice(-12) : []).map((m) => ({
        role: m?.role === "assistant" ? "model" : "user",
        parts: [{ text: String(m?.content || "") }]
      }))
    ];

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: formattedContents,
          generationConfig: {
            temperature: 0.45,
            responseMimeType: "application/json"
          }
        })
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({
        error: "Error en servicio de IA",
        detail: errText,
        useFallback: true
      });
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = extractJsonObject(rawText);

    const sanitizedRecs = (Array.isArray(parsed.recommendations) ? parsed.recommendations : [])
      .filter((rec) => {
        const prod = rec && catalogById.get(String(rec.id));
        if (!prod) return false;
        if (!targetGender) return true;
        if (targetGender === "hombre") return prod.genero === "hombre" || prod.genero === "unisex";
        if (targetGender === "mujer") return prod.genero === "mujer" || prod.genero === "unisex";
        if (targetGender === "unisex") return prod.genero === "unisex";
        return true;
      })
      .slice(0, 1)
      .map((rec) => ({
        id: String(rec.id),
        duracionEstimada: String(rec.duracionEstimada || "6–9 hrs"),
        proyeccionEstimada: String(rec.proyeccionEstimada || "Moderada a alta"),
        motivo: String(
          rec.motivo || "Seleccionada por su compatibilidad con tu perfil y disponibilidad actual."
        )
      }));

    return res.status(200).json({
      reply: String(parsed.reply || "Este es el perfume disponible más afín a tu búsqueda."),
      quickOptions: [],
      recommendations: sanitizedRecs
    });
  } catch (err) {
    return res.status(500).json({
      error: "Fallo interno en NUIT SCENT AI",
      message: err?.message || "Error inesperado",
      useFallback: true
    });
  }
}