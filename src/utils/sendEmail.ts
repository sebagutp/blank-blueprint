// Función para generar el contenido HTML del correo
export function generateContactEmailContent(formData: {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
}): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Nuevo contacto desde la web de Datawalt</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            background-color: #f9f9f9;
          }
          .container {
            background-color: #ffffff;
            border-radius: 5px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            overflow: hidden;
          }
          .header {
            padding: 20px;
            text-align: center;
            border-bottom: 1px solid #eee;
          }
          .header img {
            max-width: 180px;
          }
          .content {
            padding: 30px;
          }
          .footer {
            background-color: #f2f2f2;
            color: #666;
            text-align: center;
            padding: 15px;
            font-size: 12px;
            border-top: 1px solid #eee;
          }
          .contact-info {
            background-color: #f9f9f9;
            border-left: 3px solid #723BC7;
            padding: 15px;
            margin: 20px 0;
          }
          h1 {
            color: #333;
            font-size: 24px;
            margin-top: 0;
          }
          h2 {
            color: #723BC7;
            font-size: 18px;
            margin-top: 0;
          }
          .button {
            display: inline-block;
            background-color: #723BC7;
            color: white;
            text-decoration: none;
            padding: 10px 20px;
            border-radius: 4px;
            margin-top: 20px;
          }
          p {
            margin: 10px 0;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <img src="https://datawalt.cl/assets/datawalt.png" alt="Datawalt Logo">
          </div>
          <div class="content">
            <h1>Nuevo Contacto</h1>
            <p>Se ha recibido un nuevo contacto a través del formulario del sitio web:</p>
            
            <div class="contact-info">
              <h2>Información de Contacto</h2>
              <p><strong>Nombre:</strong> ${formData.nombre}</p>
              <p><strong>Email:</strong> ${formData.email}</p>
              <p><strong>Teléfono:</strong> ${formData.telefono}</p>
              <p><strong>Empresa:</strong> ${formData.empresa}</p>
            </div>
          </div>
          <div class="footer">
            <p>Datawalt - Hacemos visible lo invisible en tus datos empresariales</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

export async function enviarCorreo(formData: {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
}) {
  const apiUrl =
    "https://datawalt.datawalt.app/api/bidireccionalidad/sendEmail";
  const apiKeyBase64 = process.env.DATAWALT_API_KEY_BASE64;

  if (!apiKeyBase64) {
    throw new Error("No api key");
  }

  // Decodificar la API key de base64
  const apiKey = Buffer.from(apiKeyBase64, "base64").toString();
  console.log({ apiKey });

  const content = generateContactEmailContent({
    nombre: formData.nombre,
    email: formData.email,
    telefono: formData.telefono,
    empresa: formData.empresa,
  });

  const emailsTo = [
    "tomas@datawalt.cl",
    "lucas@datawalt.cl",
    "marcos@datawalt.cl",
    "nicolas.chaima@datawalt.cl",
    "felipe@datawalt.cl",
    "javier@datawalt.cl",
    "fernanda.jimenez@datawalt.cl",
  ];

  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify({
      emails_to: emailsTo,
      subject: "Nuevo contacto desde Datawalt.cl",
      message: content,
      by: "contacto@datawalt.cl",
    }),
  };

  const response = await fetch(apiUrl, options);

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `HTTP error! status: ${response.status}, body: ${errorBody}`,
    );
  }

  const result = (await response.json()) as unknown;
  return result;
}
