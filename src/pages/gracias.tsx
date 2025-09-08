import Head from "next/head";
import { Navbar } from "~/components/Navbar";
import { FooterSection } from "~/components/Footer";
import { IconCircleCheck, IconHome } from "@tabler/icons-react";
import Link from "next/link";
import { validateAndConsumeToken } from "~/utils/thankYouTokens";
import type { GetServerSideProps } from "next";

interface GraciasPageProps {
  isValidAccess: boolean;
}

export default function GraciasPage({ isValidAccess }: GraciasPageProps) {
  // If access is not valid, this won't render (redirected in getServerSideProps)
  if (!isValidAccess) {
    return null;
  }

  return (
    <>
      <Head>
        <title>¡Gracias por contactarnos! - Datawalt</title>
        <meta
          name="description"
          content="Gracias por contactarnos. Hemos recibido tu información y nuestro equipo se pondrá en contacto contigo pronto."
        />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-[var(--color-primary-offwhite)]">
        <Navbar />
        
        <section className="flex min-h-[80vh] items-center justify-center py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-md text-center">
              {/* Success Card */}
              <div className="rounded-2xl bg-white p-8 shadow-[8px_8px_0_0_var(--color-primary-purple)] border-2 border-[var(--color-primary-purple)]">
                {/* Success Icon */}
                <div className="mb-6 flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                    <IconCircleCheck 
                      size={48} 
                      className="text-green-600" 
                      strokeWidth={2}
                    />
                  </div>
                </div>

                {/* Success Message */}
                <h1 className="mb-4 text-3xl font-bold text-[var(--color-primary-purple)]">
                  ¡Gracias por contactarnos!
                </h1>
                
                <p className="mb-6 text-lg text-gray-700 leading-relaxed">
                  Hemos recibido tu información correctamente. Nuestro equipo se pondrá en contacto contigo a la brevedad para conocer más sobre tus necesidades.
                </p>

                <p className="mb-8 text-sm text-gray-600">
                  Mientras tanto, puedes seguir explorando nuestras soluciones de Business Intelligence.
                </p>

                {/* Return Button */}
                <Link
                  href="/"
                  className="inline-flex cursor-pointer items-center rounded-[10em] border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-salmon)] px-8 py-3 text-[17px] font-semibold text-[var(--color-primary-purple)] shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
                >
                  <IconHome size={20} className="mr-2" />
                  Volver al inicio
                </Link>
              </div>
            </div>
          </div>
        </section>

        <FooterSection />
      </main>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { token } = context.query;

  // If no token provided, redirect to home
  if (!token || typeof token !== 'string') {
    return {
      redirect: {
        destination: '/',
        permanent: false,
      },
    };
  }

  // Validate and consume the token
  const isValidToken = validateAndConsumeToken(token);

  // If token is invalid or expired, redirect to home
  if (!isValidToken) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
      },
    };
  }

  // Token is valid, allow access to thank you page
  return {
    props: {
      isValidAccess: true,
    },
  };
};