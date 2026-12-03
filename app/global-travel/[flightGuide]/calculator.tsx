"use client";

import { useState, type FormEvent } from "react";

const crateFields = [
  "Nose to base of tail",
  "Floor to elbow",
  "Widest part of body",
  "Floor to highest point of head or ears",
  "Bedding thickness",
];

const costFields = [
  "Airline or cargo fee",
  "Crate and supplies",
  "Veterinary visits, tests and documents",
  "Agent and destination handling fees",
  "Ground transport and overnight costs",
  "Contingency reserve",
];

export function FlightCalculator({ mode }: { mode: "crate" | "cost" }) {
  const isCrate = mode === "crate";
  const fields = isCrate ? crateFields : costFields;
  const [result, setResult] = useState("");
  const [unit, setUnit] = useState(isCrate ? "cm" : "USD");

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = fields.map((_, index) => Number(form.get(String(index))));
    if (values.some((value) => !Number.isFinite(value) || value < 0)) {
      setResult("Enter valid, non-negative numbers.");
      return;
    }
    if (isCrate) {
      const [length, elbow, width, height, bedding] = values;
      const factor = form.has("short-nosed") ? 1.1 : 1;
      const dimensions = [length + elbow / 2, width * 2, height + bedding];
      const rounded = dimensions.map((dimension) => Math.ceil(dimension * factor));
      setResult(`Minimum internal dimensions, rounded up: ${rounded.join(" × ")} ${unit} (length × width × height).`);
      return;
    }
    const total = values.reduce((sum, value) => sum + value, 0);
    const formatted = new Intl.NumberFormat("en", { style: "currency", currency: unit }).format(total);
    setResult(`Estimated total: ${formatted}.`);
  }

  return (
    <form className="flight-calculator" onSubmit={calculate} onChange={() => setResult("")}>
      <fieldset>
        <legend>{isCrate ? "Enter your dog’s measurements" : "Enter your travel quotes and estimates"}</legend>
        <label>
          {isCrate ? "Measurement unit" : "Budget currency"}
          <select value={unit} onChange={(event) => setUnit(event.target.value)}>
            {(isCrate ? ["cm", "in"] : ["USD", "GBP", "EUR", "ZAR", "CAD", "AUD", "NZD", "INR", "JPY"]).map((option) =>
              <option key={option}>{option}</option>
            )}
          </select>
        </label>
        {fields.map((label, index) => (
          <label key={label}>
            {label} ({unit})
            <input name={String(index)} type="number" inputMode="decimal" step="any"
              min={isCrate && index < 4 ? 0.01 : 0} max={isCrate ? (unit === "cm" ? 300 : 120) : 1000000000}
              required={isCrate && index < 4} />
          </label>
        ))}
        {isCrate && <label className="flight-checkbox"><input name="short-nosed" type="checkbox" /> Apply IATA’s 10% allowance for short-nosed breeds</label>}
        <button className="button button-primary" type="submit">{isCrate ? "Calculate crate size" : "Calculate trip budget"}</button>
        <output aria-live="polite">{result}</output>
        <p>{isCrate ? "This estimate is for one dog travelling in a rigid kennel. Confirm fit and acceptance with the operating airline." : "Use one currency for all entries. Leave a field blank if the cost is included elsewhere or does not apply."}</p>
      </fieldset>
    </form>
  );
}
