import { Html, Head, Main, NextScript } from 'next/document';
import Script from 'next/script';

// Constantes para IDs
const FB_PIXEL_ID = '996536909221690';
const GTM_ID = 'GTM-PMTK7NMR';
const GA4_ID = 'G-BP8MLSVT35';
const LINKEDIN_ID = '7454402';

export default function Document() {
  return (
    <Html lang="es">
      <Head>
        {/* GTM y GA4 init */}
        <Script
          id="gtm-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA4_ID}');
            `
          }}
        />

        {/* DNS prefetch para recursos externos */}
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link rel="dns-prefetch" href="//connect.facebook.net" />
        <link rel="dns-prefetch" href="//snap.licdn.com" />

        {/* Meta tags adicionales para SEO */}
        <meta charSet="utf-8" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="msapplication-TileColor" content="#6366f1" />
        <meta name="theme-color" content="#6366f1" />
        
        {/* Favicon optimizado para SEO */}
        <link
          rel="icon"
          href="https://firebasestorage.googleapis.com/v0/b/wsuite3.appspot.com/o/isologos%2FLogo2020_Icono.png?alt=media&token=af5977db-fbbc-448e-b540-61dd04b728be"
        />
        <link
          rel="apple-touch-icon"
          href="https://firebasestorage.googleapis.com/v0/b/wsuite3.appspot.com/o/isologos%2FLogo2020_Icono.png?alt=media&token=af5977db-fbbc-448e-b540-61dd04b728be"
        />
        <link
          rel="shortcut icon"
          href="https://firebasestorage.googleapis.com/v0/b/wsuite3.appspot.com/o/isologos%2FLogo2020_Icono.png?alt=media&token=af5977db-fbbc-448e-b540-61dd04b728be"
        />
      </Head>
      <body className="overflow-x-hidden">
        <Main />
        <NextScript />

        {/* Noscript tags */}
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
          <img 
            height="1" 
            width="1" 
            style={{ display: 'none' }} 
            alt="" 
            src={`https://px.ads.linkedin.com/collect/?pid=${LINKEDIN_ID}&fmt=gif`}
          />
        </noscript>
      </body>
    </Html>
  );
}