import type { Metadata, Viewport } from "next";
import { Cinzel, DM_Sans, Google_Sans, Josefin_Sans, Lora, Tiro_Devanagari_Sanskrit } from "next/font/google";
import { config as faConfig } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { RouteTransition } from "@/components/layout/RouteTransition";
import { SmoothScroll } from "@/animations/scroll/SmoothScroll";
import { palette } from "@/constants/theme";
import { SITE } from "@/constants/site";
import "./globals.css";

faConfig.autoAddCss = false;

/** Labels: Josefin Sans, elegant geometric capitals for the menu and eyebrows. */
const josefin = Josefin_Sans({ variable: "--font-labelface", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

/** Display: Lora, a gentle, warm book serif with a true italic. */
const lora = Lora({ variable: "--font-displayface", subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap" });

/** Display: Google Sans, for every heading. */
const googleSans = Google_Sans({ variable: "--font-heroface", subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap" });

/** Body: DM Sans, a clean, warm, very readable sans. */
/** Accent: Cinzel, inscription capitals for single words that carry the feeling (Inner Balance hero). */
const cinzel = Cinzel({ variable: "--font-accent", subsets: ["latin"], weight: ["500"], display: "swap", preload: false });

const dmSans = DM_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["300", "400", "500"], display: "swap" });


/** Devanagari accents (ॐ, वृक्ष, श्वास …). */
const sanskrit = Tiro_Devanagari_Sanskrit({
  variable: "--font-sanskrit",
  subsets: ["devanagari"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.legacyUrl),
  title: { default: `${SITE.name} · ${SITE.concept}`, template: `%s · ${SITE.name}` },
  description:
    "A nature-centred spiritual ashram near Hyderabad, founded in 1987 by H.H. Sadguru Sri Sri Sri Sai Kumarji.",
};

export const viewport: Viewport = { themeColor: palette.forestDeep };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${josefin.variable} ${lora.variable} ${googleSans.variable} ${dmSans.variable} ${sanskrit.variable} ${cinzel.variable}`}
    >
      {/* Extensions (e.g. Grammarly) inject attributes into <body> before hydration */}
      <body suppressHydrationWarning>
        <SmoothScroll>
          {children}
          <RouteTransition />
        </SmoothScroll>
      </body>
    </html>
  );
}
