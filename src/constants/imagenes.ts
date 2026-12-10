import { ImageSourcePropType } from "react-native";


export const imagenes: Record<string, ImageSourcePropType> = {
  hamburguesa: require("../../assets/productos/hamburguesa.png"),

};

// Lista de nombres para elegir en el formulario (sin "default")
export const listaImagenes = Object.keys(imagenes).filter((n) => n !== "default");
 