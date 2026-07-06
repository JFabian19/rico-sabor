import type { MenuConfig } from "./types";

/**
 * CONFIGURACIÓN DE LA CARTA DIGITAL (React Version)
 * Modifica estos valores para personalizar el branding, colores y datos de tu restaurante.
 */
export const MENU_CONFIG: MenuConfig = {
  // BRANDING GENERAL
  branding: {
    restaurantName: "Rico Sabor Restaurant",
    slogan: "Restaurant",
    logoUrl: "/logo.jpeg", // Enlace a tu logo local
    coverImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80", // Imagen de fondo inicial (hero)
    socials: {
      whatsapp: "https://wa.me/51910039540"
    }
  },

  // PALETA DE COLORES Y DISEÑO
  theme: {
    primaryColor: "#F5B82E",       // Amarillo dorado
    secondaryColor: "#ffffff",     // Color secundario
    bgColor: "#1A120B",            // Color de fondo oscuro cálido
    cardBgColor: "#0B0B0B",        // Tarjetas negro oscuro
    textColor: "#f3f4f6",          // Color del texto principal
    textMutedColor: "#9ca3af",     // Color del texto secundario/descriptivo
    borderRadius: "16px",          // Redondeado de bordes
    fontFamily: "'Poppins', sans-serif" // Tipografía base
  },

  // CONFIGURACIÓN DE LA TIENDA / PEDIDOS
  store: {
    whatsappNumber: "51910039540", // Número de WhatsApp para recibir pedidos
    currency: "S/.",                // Símbolo de moneda
    enableCart: true,              // Carrito de compras flotante
    tax: 0.00,                      
    deliveryCost: 0.00             
  },

  // CONFIGURACIÓN DE LA FUENTE DE DATOS
  dataSource: {
    type: "local", 
    sheetsUrl: "" 
  }
};
