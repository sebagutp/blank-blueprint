import { type AppType } from "next/app";
import localFont from "next/font/local";
import { Analytics } from "../components/Analytics";

import "~/styles/globals.css";
import "react-phone-number-input/style.css";

const spaceGrotesk = localFont({
  src: [
    {
      path: "../../public/fonts/SpaceGrotesk-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/SpaceGrotesk-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/SpaceGrotesk-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/SpaceGrotesk-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/SpaceGrotesk-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
});

const lttRecoleta = localFont({
  src: [
    {
      path: "../../public/fonts/LttRecoleta-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/LttRecoleta-ExtraLight.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/LttRecoleta-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/LttRecoleta-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/LttRecoleta-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/LttRecoleta-SemiBold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/LttRecoleta-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/LttRecoleta-Black.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-lttrecoleta",
  display: "swap",
});

const refinder = localFont({
  src: [
    {
      path: "../../public/fonts/Refinder-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Refinder-Oblique.otf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-refinder-local",
  display: "swap",
});

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <div
      className={`${spaceGrotesk.variable} ${lttRecoleta.variable} ${refinder.variable} font-recoleta`}
    >
      <Analytics />
      <Component {...pageProps} />
    </div>
  );
};

export default MyApp;
