export function InitialCTASection() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-4 text-3xl font-bold text-[var(--color-primary-purple)]">
          Transforma tu ERP en una máquina de insights en 24 horas
        </h2>
        <p className="mb-8 text-xl text-[var(--color-primary-purple)]">
          Sin instalaciones complejas. Sin interrumpir tu operación. Con
          resultados desde el día 1.
        </p>
        <button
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
          className="rounded-lg bg-[var(--color-primary-red)] px-8 py-4 text-lg font-semibold text-white transition hover:opacity-90"
        >
          Comenzar Ahora
        </button>
      </div>
    </section>
  );
}
