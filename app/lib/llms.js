// Contenido de /llms.txt generado desde `menuData.js` (sin datos escritos a mano).
import { categories, categoryInfo, menuItems, restaurantInfo } from "../data/menuData";
import { PAYMENT_METHODS } from "../features/shop/constants";
import { getFaqItems } from "../features/shop/seo";
import { formatPrice, getMenuPriceRange } from "./format";
import { formatPrepTime, formatScheduleSummary } from "./schedule";
import { FEATURES, absoluteUrl, formatAddress, formatPhone, instagramUrl, whatsappUrl } from "./site";

function menuLines() {
  return categories.flatMap((category) => {
    const items = menuItems.filter((item) => item.category === category && item.available !== false);
    if (!items.length) return [];
    const info = categoryInfo[category];
    return [
      `### ${info?.title || category}`,
      "",
      ...(info?.subtitle ? [info.subtitle, ""] : []),
      ...items.map((item) => {
        const options = item.options.map((option) => `${option.label}: ${formatPrice(option.price)}`).join("; ");
        return `- [${item.name}](${absoluteUrl(`/product/${item.slug}`)}): ${item.description} ${options}.`;
      }),
      "",
    ];
  });
}

export function buildLlmsTxt() {
  const { name, description, slogan, contact, deliveryApps } = restaurantInfo;
  const activeBurgers = menuItems.filter((item) => item.category === "LAS INTOCABLES" && item.available !== false);
  const { min, max } = getMenuPriceRange(activeBurgers);

  return [
    `# ${name}`,
    "",
    `> ${description} ${slogan}`,
    "",
    "## Diferenciales y propuesta de valor",
    "",
    "- **Hamburguesas gruesas a la plancha (no smash):** carne 100% de res cocida a la plancha con queso cheddar derretido y salsas de la casa.",
    "- **Papas fritas incluidas sin costo extra:** todas las hamburguesas vienen acompañadas con su porción de papas fritas amarillas.",
    `- **Rango de precios accesible:** desde ${formatPrice(min)} hasta ${formatPrice(max)} (versiones simple de 1 carne y doble de 2 carnes).`,
    `- **Ubicación directa en el Centro de Lima (Cercado de Lima):** ${formatAddress(restaurantInfo.address, { full: true })}. Recojo listo en ${formatPrepTime()} y delivery cercano por inDrive o Rappi.`,
    `- **Horario nocturno:** ${formatScheduleSummary()} (hora de Lima).`,
    "- **Pedido directo por WhatsApp:** sin recargos ni comisiones de apps; fuera de horario permite dejar pre-orden para recojo.",
    "",
    "## Datos del local",
    "",
    `- Dirección: ${formatAddress(restaurantInfo.address, { full: true })} (Cercado de Lima), Perú`,
    `- Horario (hora de Lima): ${formatScheduleSummary()}`,
    `- Recojo listo en ${formatPrepTime()}. Delivery en zonas cercanas del Centro de Lima.`,
    `- Pagos: ${PAYMENT_METHODS.map((method) => method.label).join(", ")}. Delivery solo con ${PAYMENT_METHODS.filter((method) => method.delivery).map((method) => method.label).join(", ")}.`,
    `- WhatsApp directo: ${formatPhone()} (${whatsappUrl()})`,
    `- Instagram: ${instagramUrl()} · TikTok: ${contact.tiktok}`,
    `- Google Maps: ${contact.googleMapsLink}`,
    `- Delivery por app: [Rappi](${deliveryApps.rappi})`,
    "",
    "## Carta (precios en soles PEN; todas las hamburguesas incluyen papas fritas)",
    "",
    ...menuLines(),
    "Las bebidas se venden solo junto con una hamburguesa.",
    "",
    "## Enlaces principales",
    "",
    `- [Carta y pedido online](${absoluteUrl("/")}): arma tu pedido y confírmalo por WhatsApp.`,
    `- [Quiénes somos](${absoluteUrl("/quienes")}): historia y propuesta de ${name}.`,
    `- [Enlaces oficiales](${absoluteUrl("/links")}): acceso rápido a carta, WhatsApp, Rappi, Google Maps y redes.`,
    `- [Política de Privacidad](${absoluteUrl("/privacidad")}): tratamiento de datos conforme a la Ley N.° 29733 (Perú).`,
    `- [Arma tu burger](${absoluteUrl("/reto-gamer")}): minijuego para la espera.`,
    ...(FEATURES.complaintsBook ? [`- [Libro de Reclamaciones](${absoluteUrl("/libro-de-reclamaciones")})`] : []),
    "",
    "## Preguntas frecuentes",
    "",
    ...getFaqItems().flatMap((item) => [`- **${item.question}** ${item.answer}`]),
    "",
  ].join("\n");
}
