import axios from "axios";
import type { Advice } from "../types";

const url = "https://api.adviceslip.com/advice";
export const getAdvice = async () => {
  try {
    const response = await axios.get<Advice>(url);

    if (!response.data) {
      throw new Error(`Error: ${response.status} al conectar con el servidor`);
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        throw new Error(`❌ Error de servidor:  ${error.response.status}`);
      } else if (error.request) {
        throw new Error(`⚠️ No hubo respuesta del servidor`);
      } else {
        throw new Error(`⚙️ Error al configurar la petición: ${error.message}`);
      }
    } else {
      throw new Error(`💥 Error inesperado: ${error}`);
    }
  }
};
