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

    const availableCatalog = (Array.isArray(catalog) ? catalog : [])
      .filter((item) => item && !item.agotado)
      .slice(0, 100)
      .map((item) => ({
        id: String(item.id ?? item.nombre ?? ""),
        nombre: String(item.nombre || "").trim(),
        categoria: String(item.categoria || "").trim(),
        genero: String(item.genero || "").trim(),
        agotado: false,
        precioBase: Number(item.precioBase || 0),
        presentaciones: Array.isArray(item.presentaciones) ? item.presentaciones : [],
        acordes: Array.isArray(item.acordes) ? item.acordes : [],
        descripcion: String(item.descripcion || "").trim()
      }))
      .filter((item) => item.id && item.nombre);

    const validIds = new Set(availableCatalog.map((item) => item.id));

    const systemInstruction = `
Eres NUIT SCENT AI, perfumista profesional y asesor de lujo de NUIT PERFUMERÍA.
Tu misión es asesorar al cliente con elegancia, calidez y criterio olfativo, analizando:
- Gustos y preferencias olfativas, familia aromática favorita y perfumes favoritos.
- Clima, ubicación, temperatura y humedad.
- Ocasión de uso y horario (día, noche, oficina, evento, diario).
- Duración y proyección deseadas.
- Presupuesto.

REGLAS ESTRICTAS DE CATÁLOGO:
1. SOLO puedes recomendar fragancias presentes en CATALOGO_DISPONIBLE.
2. NUNCA inventes nombres, precios, presentaciones, notas/acordes ni disponibilidad.
3. Cuando entregues recomendaciones, selecciona los 3 perfumes más compatibles de CATALOGO_DISPONIBLE.
4. Responde SIEMPRE en español con tono refinado y útil.

Responde ÚNICAMENTE con un JSON válido con esta estructura:
{
  "reply": "Mensaje breve y cercano del asesor perfumista",
  "quickOptions": ["Opción 1", "Opción 2", "Opción 3"],
  "recommendations": [
    {
      "id": "id exacto del producto en CATALOGO_DISPONIBLE",
      "duracionEstimada": "Ej. 8–10 hrs en piel",
      "proyeccionEstimada": "Ej. Moderada a alta",
      "motivo": "Explicación personalizada conectando sus gustos, clima, ocasión o presupuesto"
    }
  ]
}
Si aún conviene hacer una pregunta clave antes de cerrar el top 3, deja "recommendations": [] y propón 3 o 4 opciones breves en "quickOptions". Cuando entregues el top 3, incluye hasta 3 objetos en "recommendations".
`.trim();

    const formattedContents = [
      {
        role: "user",
        parts: [
          {
            text: `PERFIL_ACTUAL: ${JSON.stringify(profile)}\nCATALOGO_DISPONIBLE: ${JSON.stringify(availableCatalog)}`
          }
        ]
      },
      {
        role: "model",
        parts: [
          {
            text: '{"reply":"Entendido. Analizaré exclusivamente las fragancias disponibles de NUIT PERFUMERÍA.","quickOptions":[],"recommendations":[]}'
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
      .filter((rec) => rec && validIds.has(String(rec.id)))
      .slice(0, 3)
      .map((rec) => ({
        id: String(rec.id),
        duracionEstimada: String(rec.duracionEstimada || "6–9 hrs"),
        proyeccionEstimada: String(rec.proyeccionEstimada || "Moderada a alta"),
        motivo: String(
          rec.motivo || "Seleccionada por su compatibilidad con tu perfil y disponibilidad actual."
        )
      }));

    return res.status(200).json({
      reply: String(parsed.reply || "¿Qué estilo de aroma buscas hoy?"),
      quickOptions: Array.isArray(parsed.quickOptions)
        ? parsed.quickOptions.slice(0, 4).map(String)
        : [],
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