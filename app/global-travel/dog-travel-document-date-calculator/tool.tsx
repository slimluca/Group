"use client";

import { useState, type FormEvent } from "react";

const format = new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeZone: "UTC" });

function dateBefore(eventDate: Date, days: number) {
  const date = new Date(eventDate);
  date.setUTCDate(date.getUTCDate() - days);
  return format.format(date);
}

export function DocumentDateCalculator() {
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  function clearResult() {
    setResult("");
    setError("");
  }

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearResult();
    const form = new FormData(event.currentTarget);
    const rawDate = String(form.get("event-date"));
    const eventDate = new Date(`${rawDate}T12:00:00Z`);
    const earliest = Number(form.get("earliest"));
    const latest = Number(form.get("latest"));
    if (!Number.isFinite(eventDate.getTime()) || eventDate.toISOString().slice(0, 10) !== rawDate) {
      setError("Enter a valid travel date.");
      return;
    }
    if (![earliest, latest].every((days) => Number.isInteger(days) && days >= 0 && days <= 365)) {
      setError("Enter a whole number from 0 to 365 for each value.");
      return;
    }
    if (earliest < latest) {
      setError("Enter the larger number of days in the earliest field.");
      return;
    }
    const firstDate = dateBefore(eventDate, earliest);
    const lastDate = dateBefore(eventDate, latest);
    setResult(earliest === latest ? `Planning date: ${firstDate}.` : `Planning window: ${firstDate} to ${lastDate}.`);
  }

  return (
    <form className="document-date-form" onSubmit={calculate} onChange={clearResult}>
      <fieldset>
        <legend>Calculate from the travel event date</legend>
        <label>
          Arrival or departure date specified by the authority
          <input name="event-date" type="date" min="2000-01-01" max="2199-12-31" required />
        </label>
        <label>
          Earliest point, in days before the event
          <input name="earliest" type="number" inputMode="numeric" step={1} min={0} max={365} required />
        </label>
        <label>
          Latest point, in days before the event
          <input name="latest" type="number" inputMode="numeric" step={1} min={0} max={365} required />
        </label>
        <button type="submit" className="button">Calculate dates</button>
        {error && <p role="alert">{error}</p>}
        <output aria-live="polite">{result}</output>
      </fieldset>
    </form>
  );
}
