"use client";

import { format } from "date-fns";
import { es } from "date-fns/locale";
import { useMemo, useState } from "react";
import type { AppointmentSelection } from "./AppointmentCalendar";

type BookingFormProps = {
  selection: AppointmentSelection | null;
};

type FormState = {
  nombre: string;
  email: string;
  telefono: string;
  notas: string;
};

const initialForm: FormState = {
  nombre: "",
  email: "",
  telefono: "",
  notas: "",
};

export function BookingForm({ selection }: BookingFormProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const appointmentSummary = useMemo(() => {
    if (!selection) return "";
    const date = format(selection.date, "EEEE d 'de' MMMM", { locale: es });
    return `${date} a las ${selection.slot.label}`;
  }, [selection]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selection) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(initialForm);
    setSubmitted(false);
  };

  if (!selection) {
    return (
      <div className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-lg backdrop-blur">
        <h3 className="text-lg font-semibold text-emerald-900">
          Completa tu reserva
        </h3>
        <p className="mt-4 text-sm text-emerald-700">
          Selecciona primero una fecha y horario en el calendario para continuar
          con la reserva.
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-white/60 bg-white p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-emerald-900">
          ¡Reserva recibida!
        </h3>
        <p className="mt-2 text-sm text-emerald-700">
          Hemos registrado la cita para <strong>{appointmentSummary}</strong>.
          Nuestro equipo se pondrá en contacto a la brevedad para confirmar los
          detalles.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500"
        >
          Reservar otra cita
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-lg backdrop-blur"
    >
      <h3 className="text-lg font-semibold text-emerald-900">
        Confirma tus datos
      </h3>
      <p className="mt-1 text-sm text-emerald-700">
        Cita seleccionada: <strong>{appointmentSummary}</strong>
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium text-emerald-800">
            Nombre completo
          </label>
          <input
            required
            value={form.nombre}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, nombre: event.target.value }))
            }
            className="w-full rounded-xl border border-emerald-100 bg-white px-4 py-3 text-sm text-emerald-900 shadow-sm transition focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            placeholder="Ej. Sofía Martínez"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-emerald-800">
            Correo electrónico
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, email: event.target.value }))
            }
            className="w-full rounded-xl border border-emerald-100 bg-white px-4 py-3 text-sm text-emerald-900 shadow-sm transition focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            placeholder="tuemail@dominio.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-emerald-800">
            Teléfono
          </label>
          <input
            required
            value={form.telefono}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, telefono: event.target.value }))
            }
            className="w-full rounded-xl border border-emerald-100 bg-white px-4 py-3 text-sm text-emerald-900 shadow-sm transition focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            placeholder="+34 654 321 987"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium text-emerald-800">
            Notas adicionales
          </label>
          <textarea
            value={form.notas}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, notas: event.target.value }))
            }
            rows={3}
            className="w-full rounded-xl border border-emerald-100 bg-white px-4 py-3 text-sm text-emerald-900 shadow-sm transition focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            placeholder="Cuéntanos si tienes alguna preferencia o condición médica."
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex w-full justify-center rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-emerald-400 hover:to-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
      >
        Solicitar reserva
      </button>
    </form>
  );
}

