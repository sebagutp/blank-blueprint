import { IconSend } from "@tabler/icons-react";
import { useState } from "react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import { useRouter } from "next/router";

export function FormularioVertical() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [telefono, setTelefono] = useState<string | undefined>(undefined);
  const router = useRouter();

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
        const data = (await response.json()) as { 
          success: boolean; 
          thankYouToken?: string; 
          error?: string 
        };
        
        if (data.thankYouToken) {
          // Redirect to thank you page with access token
          void router.push(`/gracias?token=${data.thankYouToken}`);
        } else {
          // Fallback - shouldn't happen but just in case
          alert("Gracias por contactarnos. Su información ha sido registrada y nuestro equipo se pondrá en contacto pronto.");
          form.reset();
          setTelefono(undefined);
        }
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
    <div className="mx-auto max-w-md">
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="nombre"
            className="mb-2 block text-sm font-semibold text-[var(--color-primary-purple)]"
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

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-[var(--color-primary-purple)]"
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

        <div>
          <label
            htmlFor="empresa"
            className="mb-2 block text-sm font-semibold text-[var(--color-primary-purple)]"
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

        <div>
          <label
            htmlFor="telefono"
            className="mb-2 block text-sm font-semibold text-[var(--color-primary-purple)]"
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

        <div className="flex justify-center pt-4">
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
  );
}