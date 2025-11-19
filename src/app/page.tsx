"use client";

import { AppointmentCalendar, type AppointmentSelection } from "@/components/AppointmentCalendar";
import { BookingForm } from "@/components/BookingForm";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

const servicios = [
  {
    nombre: "Ritual de aromaterapia",
    descripcion:
      "Relaja cuerpo y mente con aceites esenciales orgánicos y masajes personalizados.",
    duracion: "60 min",
  },
  {
    nombre: "Circuito hidrotermal",
    descripcion:
      "Recorrido guiado por sauna finlandesa, baño turco y piscina sensorial.",
    duracion: "90 min",
  },
  {
    nombre: "Facial luminosidad",
    descripcion:
      "Tratamiento facial con vitamina C y masaje kobido para recuperar el brillo natural.",
    duracion: "50 min",
  },
];

const beneficios = [
  "Espacios privados con aromaterapia y música inmersiva",
  "Terapeutas certificados en técnicas orientales y occidentales",
  "Infusiones herbales y snacks saludables incluidos en cada sesión",
  "Protocolos higiénicos premium y productos veganos",
];

const testimonios = [
  {
    nombre: "Marina Gómez",
    texto:
      "Una experiencia sublime. Desde la bienvenida hasta el masaje final, todo está cuidado al detalle. Volveré cada mes.",
  },
  {
    nombre: "Patricia Ríos",
    texto:
      "El circuito hidrotermal es espectacular y el personal muy profesional. Ideal para desconectar de la rutina.",
  },
  {
    nombre: "Laura Fernández",
    texto:
      "Reservar fue muy sencillo y la sesión facial dejó mi piel radiante. Recomiendo el spa sin dudarlo.",
  },
];

export default function Home() {
  const [selection, setSelection] = useState<AppointmentSelection | null>(null);

  const horariosDisponibles = useMemo(() => {
    if (!selection) return null;
    return `${selection.slot.label}`;
  }, [selection]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 text-emerald-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_rgba(255,255,255,0))]" />
      <header className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16 sm:py-20 lg:flex-row lg:items-center lg:py-24">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm">
            Serenity Spa Boutique
            <ChevronDown className="h-4 w-4 text-emerald-400" />
          </span>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Bienestar holístico en el corazón de la ciudad.
          </h1>
          <p className="max-w-xl text-lg text-emerald-700">
            Recupera tu equilibrio con rituales diseñados para calmar, nutrir y
            revitalizar. Agenda tu cita en segundos y déjate guiar por nuestras
            terapeutas expertas.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#reservar"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-emerald-400 hover:to-teal-400"
            >
              Reservar cita ahora
            </a>
            <Link
              href="tel:+34999999999"
              className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white px-6 py-3 text-sm font-semibold text-emerald-700 shadow-sm transition hover:border-emerald-300 hover:text-emerald-900"
            >
              Llamar al spa
            </Link>
          </div>
          <dl className="grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="text-sm font-medium text-emerald-600">
                Horario
              </dt>
              <dd className="text-lg font-semibold">
                Lunes a sábado, 10h - 20h
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-emerald-600">
                Ubicación
              </dt>
              <dd className="text-lg font-semibold">
                Calle Jardines 128, Madrid
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-emerald-600">
                Última cita
              </dt>
              <dd className="text-lg font-semibold">
                {horariosDisponibles ?? "Selecciona horario"}
              </dd>
            </div>
          </dl>
        </div>
        <div className="relative flex-1">
          <div className="aspect-square rounded-3xl bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.35),rgba(13,148,136,0.25),rgba(255,255,255,0))] shadow-2xl" />
          <div className="absolute inset-6 rounded-3xl border border-white/70 bg-white/40 backdrop-blur">
            <div className="absolute inset-x-8 bottom-8 space-y-2 text-white">
              <p className="text-sm font-semibold uppercase tracking-wide opacity-70">
                Ritual signature
              </p>
              <p className="text-2xl font-semibold">
                Aromas mediterráneos y calma pura
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-32 px-6 pb-32">
        <section className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold">
              Tratamientos diseñados para cada momento
            </h2>
            <p className="text-lg text-emerald-700">
              Combinamos técnicas ancestrales con la ciencia del bienestar
              moderno. Nuestros rituales buscan restablecer la armonía de tu
              cuerpo a través de aromas, texturas y temperatura.
            </p>
            <ul className="space-y-4">
              {beneficios.map((beneficio) => (
                <li
                  key={beneficio}
                  className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-white/80 p-4 text-sm text-emerald-700 shadow-sm"
                >
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-600">
                    ✦
                  </span>
                  {beneficio}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            {servicios.map((servicio) => (
              <article
                key={servicio.nombre}
                className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-lg backdrop-blur transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{servicio.nombre}</h3>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {servicio.duracion}
                  </span>
                </div>
                <p className="mt-3 text-sm text-emerald-700">
                  {servicio.descripcion}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-12" id="reservar">
          <div className="text-center">
            <h2 className="text-3xl font-semibold">
              Reserva tu momento de bienestar
            </h2>
            <p className="mt-3 text-lg text-emerald-700">
              Elige la fecha y hora que prefieras. Una vez enviada la solicitud,
              te confirmaremos por correo o teléfono.
            </p>
          </div>
          <AppointmentCalendar
            selected={selection}
            onSelect={setSelection}
          />
          <BookingForm selection={selection} />
        </section>

        <section className="space-y-10">
          <div className="text-center">
            <h2 className="text-3xl font-semibold">Historias de serenidad</h2>
            <p className="mt-2 text-lg text-emerald-700">
              Quienes nos visitan encuentran un refugio para sus sentidos.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonios.map((testimonio) => (
              <figure
                key={testimonio.nombre}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/60 bg-white/90 p-6 shadow-lg backdrop-blur"
              >
                <blockquote className="text-sm text-emerald-700">
                  “{testimonio.texto}”
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-emerald-900">
                  {testimonio.nombre}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/60 bg-gradient-to-r from-emerald-500 to-teal-500 p-10 text-white shadow-xl">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold">
                Un oasis privado para eventos especiales
              </h2>
              <p className="text-sm text-emerald-50">
                Celebra despedidas, aniversarios o encuentros corporativos en un
                entorno exclusivo. Diseñamos experiencias personalizadas con
                gastronomía saludable y tratamientos premium.
              </p>
              <Link
                href="mailto:hola@serenityspa.com"
                className="inline-flex items-center justify-center rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                Solicitar propuesta
              </Link>
            </div>
            <div className="space-y-4 rounded-2xl bg-white/15 p-6 text-sm text-emerald-50 backdrop-blur">
              <div>
                <p className="text-xs uppercase tracking-wide text-emerald-100">
                  Dirección
                </p>
                <p className="font-semibold">
                  Calle Jardines 128, Madrid
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-emerald-100">
                  Contacto
                </p>
                <p className="font-semibold">
                  hola@serenityspa.com · +34 999 999 999
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-emerald-100">
                  Horario extendido
                </p>
                <p className="font-semibold">
                  Viernes y sábados hasta las 22h bajo reserva anticipada
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-emerald-100/60 bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-emerald-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Serenity Spa Boutique. Todos los derechos reservados.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="#reservar" className="hover:text-emerald-900">
              Reservar
            </Link>
            <Link href="mailto:hola@serenityspa.com" className="hover:text-emerald-900">
              Contacto
            </Link>
            <Link href="https://maps.app.goo.gl/serenity" className="hover:text-emerald-900">
              Cómo llegar
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

