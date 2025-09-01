import { IconPhone } from "@tabler/icons-react";

export function CTASection() {
  return (
    <section className="border-b-3 bg-[var(--color-primary-red)] px-4 pt-12 pb-12 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="mb-4 text-4xl font-bold text-white">
          Transfórmate en el próximo caso de éxito ⭐
        </h2>
        <p className="mx-auto mb-8 max-w-3xl text-lg text-white/90">
          Únete a más de 60 empresas que ya han transformado su analítica.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              const elemento = document.getElementById("contacto");
              if (elemento) {
                const offsetTop = elemento.offsetTop - 80; // 80px más arriba
                window.scrollTo({
                  top: offsetTop,
                  behavior: "smooth",
                });
              }
            }}
            className="flex cursor-pointer items-center justify-center border-2 border-[var(--color-primary-purple)] bg-white px-8 py-4 text-lg font-semibold text-[var(--color-primary-purple)] shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
          >
            <IconPhone size={25} className="mr-2" />
            Agendar demo sin costo
          </button>
        </div>
      </div>
    </section>
  );
}
