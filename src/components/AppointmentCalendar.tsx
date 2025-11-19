"use client";

import { format, addMonths, subMonths, isSameDay, isBefore } from "date-fns";
import { es } from "date-fns/locale";
import { useMemo, useState } from "react";

type TimeSlot = {
  hour: string;
  label: string;
};

const BASE_SLOTS: TimeSlot[] = [
  { hour: "10:00", label: "10:00 AM" },
  { hour: "11:30", label: "11:30 AM" },
  { hour: "13:00", label: "1:00 PM" },
  { hour: "15:30", label: "3:30 PM" },
  { hour: "17:00", label: "5:00 PM" },
];

const isSpaClosed = (date: Date) => {
  const day = date.getDay();
  return day === 0; // Domingo cerrado
};

const getMonthMatrix = (reference: Date) => {
  const year = reference.getFullYear();
  const month = reference.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startOffset = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1; // Lunes como primer día

  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
  const cells: Date[] = [];

  for (let index = 0; index < totalCells; index += 1) {
    const dayNumber = index - startOffset + 1;
    cells.push(new Date(year, month, dayNumber));
  }

  return cells;
};

const buildSlotsForDate = (date: Date) => {
  if (isSpaClosed(date)) {
    return [];
  }
  // Ajuste simple: viernes tarde extendida
  if (date.getDay() === 5) {
    return [
      ...BASE_SLOTS,
      { hour: "18:30", label: "6:30 PM" },
    ];
  }
  return BASE_SLOTS;
};

const isPastDate = (date: Date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return isBefore(date, today);
};

export type AppointmentSelection = {
  date: Date;
  slot: TimeSlot;
};

type AppointmentCalendarProps = {
  onSelect(selection: AppointmentSelection): void;
  selected?: AppointmentSelection | null;
};

const weekdayLabels = ["L", "M", "X", "J", "V", "S", "D"];

export function AppointmentCalendar({
  onSelect,
  selected,
}: AppointmentCalendarProps) {
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const base = new Date();
    base.setDate(1);
    return base;
  });
  const [focusedDate, setFocusedDate] = useState<Date | null>(null);

  const monthCells = useMemo(
    () => getMonthMatrix(visibleMonth),
    [visibleMonth],
  );

  const handleSelectDate = (date: Date) => {
    if (isSpaClosed(date) || isPastDate(date) || date.getMonth() !== visibleMonth.getMonth()) {
      return;
    }

    const slots = buildSlotsForDate(date);
    if (slots.length === 0) return;

    const slot =
      selected && isSameDay(selected.date, date) ? selected.slot : slots[0];
    setFocusedDate(date);
    onSelect({ date, slot });
  };

  const handleSelectSlot = (slot: TimeSlot) => {
    if (!selected) return;
    onSelect({ date: selected.date, slot });
  };

  const hasSelection = Boolean(
    selected && !isSpaClosed(selected.date) && !isPastDate(selected.date),
  );

  const slotsForSelectedDate =
    hasSelection && selected ? buildSlotsForDate(selected.date) : [];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <section className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-lg backdrop-blur">
        <header className="mb-4 flex items-center justify-between">
          <button
            type="button"
            className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100"
            onClick={() => setVisibleMonth((prev) => subMonths(prev, 1))}
          >
            Mes anterior
          </button>
          <div className="text-center text-lg font-semibold text-emerald-900">
            {format(visibleMonth, "MMMM yyyy", { locale: es })}
          </div>
          <button
            type="button"
            className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100"
            onClick={() => setVisibleMonth((prev) => addMonths(prev, 1))}
          >
            Mes siguiente
          </button>
        </header>
        <div className="mb-2 grid grid-cols-7 text-center text-sm font-semibold uppercase tracking-wide text-emerald-500">
          {weekdayLabels.map((label) => (
            <div key={label}>{label}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-sm">
          {monthCells.map((dateObj, index) => {
            const isCurrentMonth =
              dateObj.getMonth() === visibleMonth.getMonth();
            const disabled =
              !isCurrentMonth || isPastDate(dateObj) || isSpaClosed(dateObj);
            const isSelected =
              selected && isSameDay(selected.date, dateObj) && isCurrentMonth;
            const isFocused =
              focusedDate && isSameDay(focusedDate, dateObj) && isCurrentMonth;

            return (
              <button
                key={`${dateObj.toISOString()}-${index}`}
                type="button"
                onClick={() => handleSelectDate(dateObj)}
                className={[
                  "flex h-12 items-center justify-center rounded-xl border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                  disabled
                    ? "cursor-not-allowed border-transparent text-emerald-300"
                    : "border-emerald-100 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
                  isSelected &&
                    "border-emerald-500 bg-emerald-600 text-white hover:bg-emerald-500",
                  isFocused && !isSelected && "border-emerald-400",
                  !isCurrentMonth && "bg-transparent text-emerald-200",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {dateObj.getDate()}
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-emerald-600">
          * Domingos y fechas pasadas no están disponibles.
        </p>
      </section>
      <aside className="space-y-4 rounded-3xl border border-white/60 bg-white/90 p-6 shadow-lg backdrop-blur">
        <h3 className="text-lg font-semibold text-emerald-900">
          Horarios disponibles
        </h3>
        {hasSelection ? (
          <>
            {selected && (
              <p className="text-sm text-emerald-700">
                {format(selected.date, "EEEE d 'de' MMMM", {
                  locale: es,
                })}
              </p>
            )}
            <div className="grid grid-cols-2 gap-2">
              {slotsForSelectedDate.map((slot) => {
                const active = selected && selected.slot.hour === slot.hour;
                return (
                  <button
                    key={slot.hour}
                    type="button"
                    onClick={() => handleSelectSlot(slot)}
                    className={[
                      "rounded-xl border px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                      active
                        ? "border-emerald-500 bg-emerald-600 text-white"
                        : "border-emerald-100 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
                    ].join(" ")}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <p className="text-sm text-emerald-600">
            Selecciona una fecha disponible para ver los horarios.
          </p>
        )}
      </aside>
    </div>
  );
}
