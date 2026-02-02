// pages/api/invoke-model.js
import axios from 'axios';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { input } = req.body; // Obtén la entrada del cuerpo de la solicitud

    try {
      const response = await axios.post(
        'https://api-inference.huggingface.co/models/nombre_del_modelo', // Reemplaza con tu modelo
        { inputs: input },
        {
          headers: {
            Authorization: `Bearer ${process.env.HUGGINGFACE_TOKEN}`, // Asegúrate de tener tu token en las variables de entorno
          },
        }
      );

      res.status(200).json(response.data);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al invocar el modelo' });
    }
  } else {
    // Maneja cualquier otra solicitud que no sea POST
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Método ${req.method} no permitido`);
  }
}

handler();