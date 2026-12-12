import { Anton, Poppins } from "next/font/google";
import "./globals.css";
import { menuItems, restaurantInfo } from "./data/menuData";
import JsonLd from "./components/JsonLd";
import { formatPrice, getMenuPriceRange } from "./lib/format";
import { formatPrepTime } from "./lib/schedule";
import { buildRestaurantSchema } from "./features/shop/seo";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { GA_MEASUREMENT_ID, GOOGLE_SITE_VERIFICATION, GTM_ID, SITE_URL } from "./lib/site";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const { min: FROM_PRICE } = getMenuPriceRange(menuItems.filter((item) => item.category === "LAS INTOCABLES" && item.available !== false));
const TITLE = "BIG JACK | Hamburguesas artesanales con papas en el Centro de Lima";
const DESCRIPTION = `Hamburguesas gruesas 100% res a la plancha con papas fritas incluidas desde ${formatPrice(FROM_PRICE)} en el Centro de Lima (Pje. Larrabure 142). Recojo en ${formatPrepTime()} o delivery nocturno.`;
const OG_IMAGE = {
  url: "/images/og-bigjack.jpg",
  width: 1200,
  height: 630,
  alt: "BIG JACK: hamburguesas gruesas a la plancha con papas incluidas en el Centro de Lima",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f0f12",
  colorScheme: "dark",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${restaurantInfo.name}` },
  description: DESCRIPTION,
  applicationName: restaurantInfo.name,
  keywords: [
    "hamburguesas centro de lima",
    "hamburguesas cercado de lima",
    "hamburguesas artesanales lima",
    "hamburguesas con papas incluidas lima",
    "hamburguesas a la plancha lima",
    "hamburguesas de noche lima",
    "delivery hamburguesas centro de lima",
    "hamburguesa royal lima",
    "hamburguesa a lo pobre lima",
    "hamburguesa con tocino lima",
    "big jack lima",
    "carta big jack",
  ],
  authors: [{ name: restaurantInfo.name }],
  creator: restaurantInfo.name,
  publisher: restaurantInfo.name,
  category: "food",
  formatDetection: { email: false, address: false, telephone: false },
  // Íconos: los genera Next desde app/favicon.ico, app/icon.svg y app/apple-icon.png (npm run brand).
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: restaurantInfo.name,
    locale: "es_PE",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : undefined,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-PE" className={`${poppins.variable} ${anton.variable}`}>
      <body className="antialiased">
        <JsonLd data={buildRestaurantSchema()} />
        {children}
      </body>
      {GA_MEASUREMENT_ID && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}
      {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
    </html>
  );
}
