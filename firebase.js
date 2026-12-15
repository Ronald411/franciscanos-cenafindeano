// Configuración de Firebase para la invitación y la página de administración.
// Pega aquí los datos de tu app web:
// Consola de Firebase → Configuración del proyecto → Tus apps → SDK de Firebase → Configuración
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

export const firebaseConfig = {
  apiKey: "PEGAR_AQUI",
  authDomain: "PEGAR_AQUI",
  projectId: "PEGAR_AQUI",
  storageBucket: "PEGAR_AQUI",
  messagingSenderId: "PEGAR_AQUI",
  appId: "PEGAR_AQUI"
};

export const configurado = !String(firebaseConfig.apiKey).includes("PEGAR");
export const app = configurado ? initializeApp(firebaseConfig) : null;
