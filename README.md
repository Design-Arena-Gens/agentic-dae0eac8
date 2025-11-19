# Serenity Spa Boutique

Sitio web desarrollado con Next.js y Tailwind CSS para reservar citas en un spa boutique. Incluye un calendario interactivo que permite seleccionar fecha y horario, un formulario de reserva y secciones informativas sobre tratamientos y testimonios.

## 🚀 Scripts disponibles

- `npm run dev` – Inicia el servidor de desarrollo en `http://localhost:3000`.
- `npm run build` – Genera la versión optimizada de producción.
- `npm start` – Sirve la aplicación en modo producción.
- `npm run lint` – Ejecuta las reglas de ESLint configuradas por Next.js.

## 🧰 Tecnologías

- Next.js 16 con App Router y TypeScript.
- Tailwind CSS (v4).
- date-fns para formateo y manipulación de fechas.
- lucide-react para iconografía ligera.

## 💡 Personalización

Los textos, horarios y servicios se encuentran en `src/app/page.tsx`. Los componentes interactivos del calendario y el formulario están en `src/components/AppointmentCalendar.tsx` y `src/components/BookingForm.tsx`.

## 📦 Despliegue

El proyecto está listo para desplegar en Vercel. Ejecuta:

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-dae0eac8
```

Tras el despliegue, verifica:

```bash
curl https://agentic-dae0eac8.vercel.app
```

Ajusta la información del spa y agrega integraciones con tu backend o herramientas de reservas según sea necesario.

