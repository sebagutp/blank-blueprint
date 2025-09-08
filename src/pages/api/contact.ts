import type { NextApiRequest, NextApiResponse } from "next";
import { enviarCorreo } from "../../utils/sendEmail";
import { generateThankYouToken } from "../../utils/thankYouTokens";

const apiKeyBase64 = process.env.DATAWALT_STORE_PROSPECT_API_KEY_BASE64;
const API_KEY = apiKeyBase64
  ? Buffer.from(apiKeyBase64, "base64").toString()
  : "";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  // Solo aceptar solicitudes POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    // Verificar que la API key esté definida
    if (!API_KEY) {
      throw new Error("API key no configurada");
    }

    // Depuración - Mostrar los primeros 10 caracteres de la API key para verificar
    console.log("API Key (primeros 10 chars):", API_KEY.substring(0, 10));
    console.log("Longitud de la API key:", API_KEY.length);

    const { nombre, email, telefono, empresa } = req.body as {
      nombre?: string;
      email?: string;
      telefono?: string;
      empresa?: string;
    };

    // Validar los campos requeridos (solo 4 campos en el nuevo formulario)
    if (!nombre || !email || !telefono || !empresa) {
      return res.status(400).json({ error: "Faltan campos requeridos" });
    }

    // Enviar datos al endpoint de datawalt.app para guardar en la base de datos
    // Adaptamos para enviar solo los 4 campos, pero mantenemos compatibilidad con la API
    const storeResponse = await fetch(
      "https://datawalt.app/api/landing/storeProspect",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": API_KEY,
        },
        body: JSON.stringify({
          nombre: nombre,
          email: email,
          telefono: telefono,
          empresa: empresa,
        }),
      },
    );

    const storeData = (await storeResponse.json()) as {
      error?: string;
      data?: unknown;
    };

    if (!storeResponse.ok) {
      console.log("Respuesta de error:", {
        status: storeResponse.status,
        statusText: storeResponse.statusText,
        data: storeData,
      });
      throw new Error(
        `Error al guardar el prospecto: ${storeData.error ?? "Error desconocido"}`,
      );
    }

    // Enviar el correo electrónico con los 4 campos obligatorios
    await enviarCorreo({
      nombre: nombre,
      email: email,
      telefono: telefono,
      empresa: empresa,
    });

    // Generate access token for thank you page
    const thankYouToken = generateThankYouToken();

    // Devolver éxito con token
    return res.status(200).json({
      success: true,
      prospectData: storeData.data,
      thankYouToken: thankYouToken,
    });
  } catch (error) {
    console.error("Error al procesar la solicitud:", error);
    return res.status(500).json({
      error: "Error al procesar la solicitud",
      details: error instanceof Error ? error.message : String(error),
    });
  }
}
