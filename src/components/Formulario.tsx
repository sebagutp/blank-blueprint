import { IconSend } from "@tabler/icons-react";
import { useState } from "react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";

export function Formulario() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [telefono, setTelefono] = useState<string | undefined>(undefined);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    // Get form values
    const formDataObj = {
      nombre: formData.get("nombre") as string,
      email: formData.get("email") as string,
      telefono: formData.get("telefono") as string,
      empresa: formData.get("empresa") as string,
    };

    // Email validation (client-side)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!emailPattern.test(formDataObj.email)) {
      alert("Por favor, ingrese un email válido.");
      setIsSubmitting(false);
      return;
    }

    // Phone validation (client-side)
    if (!telefono || !isValidPhoneNumber(telefono)) {
      alert("Por favor, ingrese un teléfono válido.");
      setIsSubmitting(false);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formDataObj,
          // ensure we send the validated, current phone value
          telefono: telefono,
        }),
      });

      if (response.ok) {
        alert(
          "Gracias por contactarnos. Su información ha sido registrada y nuestro equipo se pondrá en contacto pronto.",
        );
        form.reset();
        // clear controlled phone input
        setTelefono(undefined);
      } else {
        const data = (await response.json()) as { error?: string };
        alert(
          `Error al enviar el formulario: ${data.error ?? "Intente nuevamente"}`,
        );
      }
    } catch (error) {
      console.error("Error:", error);
      alert(
        "Error al enviar el formulario. Por favor, intente nuevamente más tarde.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[var(--color-primary-salmon)]"
      style={{ scrollMarginTop: "40px" }}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="z-10 mx-auto max-w-3xl text-center">
          <h2 className="mb-3 text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl">
            Conversemos
          </h2>
          <p className="mb-10 text-[var(--color-primary-purple)]/90">
            Déjanos tus datos y te contactaremos a la brevedad
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <form
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
            onSubmit={handleSubmit}
          >
            <div className="md:col-span-1">
              <label
                htmlFor="nombre"
                className="mb-1 block text-sm font-semibold text-[var(--color-primary-purple)]"
              >
                Nombre
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                className="w-full rounded-[10em] border-2 border-[var(--color-primary-purple)]/30 bg-white px-4 py-3 text-[var(--color-primary-purple)] shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-150 ease-in-out outline-none focus:translate-x-[-1px] focus:translate-y-[2px] focus:border-[var(--color-primary-purple)] focus:shadow-[0_0_0_0_var(--color-primary-purple)]"
              />
            </div>

            <div className="md:col-span-1">
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-semibold text-[var(--color-primary-purple)]"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-[10em] border-2 border-[var(--color-primary-purple)]/30 bg-white px-4 py-3 text-[var(--color-primary-purple)] shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-150 ease-in-out outline-none focus:translate-x-[-1px] focus:translate-y-[2px] focus:border-[var(--color-primary-purple)] focus:shadow-[0_0_0_0_var(--color-primary-purple)]"
              />
            </div>

            <div className="md:col-span-1">
              <label
                htmlFor="empresa"
                className="mb-1 block text-sm font-semibold text-[var(--color-primary-purple)]"
              >
                Empresa
              </label>
              <input
                id="empresa"
                name="empresa"
                type="text"
                required
                className="w-full rounded-[10em] border-2 border-[var(--color-primary-purple)]/30 bg-white px-4 py-3 text-[var(--color-primary-purple)] shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-150 ease-in-out outline-none focus:translate-x-[-1px] focus:translate-y-[2px] focus:border-[var(--color-primary-purple)] focus:shadow-[0_0_0_0_var(--color-primary-purple)]"
              />
            </div>

            <div className="md:col-span-1">
              <label
                htmlFor="telefono"
                className="mb-1 block text-sm font-semibold text-[var(--color-primary-purple)]"
              >
                Teléfono
              </label>
              <div className="w-full rounded-[10em] border-2 border-[var(--color-primary-purple)]/30 bg-white px-4 py-3 text-[var(--color-primary-purple)] shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-150 ease-in-out outline-none focus-within:translate-x-[-1px] focus-within:translate-y-[2px] focus-within:border-[var(--color-primary-purple)] focus-within:shadow-[0_0_0_0_var(--color-primary-purple)]">
                <PhoneInput
                  id="telefono"
                  name="telefono"
                  international
                  defaultCountry="CL"
                  countryCallingCodeEditable={false}
                  placeholder=""
                  value={telefono}
                  onChange={setTelefono}
                  required
                  className="flex w-full items-center"
                />
              </div>
            </div>

            <div className="mt-8 flex justify-center md:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`flex cursor-pointer items-center rounded-[10em] border-2 border-[var(--color-primary-purple)] bg-white px-8 py-3 text-[17px] font-semibold text-[var(--color-primary-purple)] shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-150 ease-in-out hover:translate-x-[2px] hover:translate-y-[-4px] hover:shadow-[-2px_5px_0_0_var(--color-primary-purple)] active:translate-x-[-1px] active:translate-y-[2px] active:shadow-[0_0_0_0_var(--color-primary-purple)] ${isSubmitting ? "cursor-not-allowed opacity-50" : ""}`}
              >
                <IconSend size={20} className="mr-2" />
                {isSubmitting ? "Enviando..." : "Enviar"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Flecha blanca desde arriba */}
      <div className="pointer-events-none absolute -top-14 left-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/arrows/white-arrow.svg"
          alt="flecha blanca"
          className="z-0 h-[12rem] w-full rotate-x-180"
        />
      </div>

      {/* Flecha purpura desde abajo hacia la izquierda */}
      <div className="pointer-events-none absolute right-20 -bottom-14">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/arrows/purple-arrow.svg"
          alt="flecha blanca"
          className="h-[12rem] w-full scale-x-[-1]"
        />
      </div>
    </section>
  );
}
