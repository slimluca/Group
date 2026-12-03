"use client";

import { useState } from "react";

const stages = [
  "Home pickup",
  "Crate and preparation",
  "Veterinary paperwork support",
  "Carrier and transit handling",
  "Destination clearance",
  "Delivery after release",
] as const;
const statuses = ["Unconfirmed", "Included", "Excluded", "Not required"] as const;
type Status = (typeof statuses)[number];

type Quote = {
  id: number;
  name: string;
  price: string;
  extras: string;
  coverage: Status[];
};

function newQuote(id: number): Quote {
  return { id, name: "", price: "", extras: "", coverage: stages.map(() => "Unconfirmed") };
}

function comparableTotal(quote: Quote) {
  if (quote.price === "") return null;
  const total = Number(quote.price) + Number(quote.extras);
  return Number.isFinite(total) && total >= 0 ? total : null;
}

export function QuoteComparisonTool() {
  const [quotes, setQuotes] = useState(() => [newQuote(1), newQuote(2)]);
  const [currency, setCurrency] = useState("USD");
  const [nextId, setNextId] = useState(3);
  const [copyStatus, setCopyStatus] = useState("");
  const format = new Intl.NumberFormat("en", { style: "currency", currency });
  const quoteName = (quote: Quote, index: number) => quote.name.trim() || `Quote ${index + 1}`;

  function update(id: number, changes: Partial<Quote>) {
    setQuotes((current) => current.map((quote) => quote.id === id ? { ...quote, ...changes } : quote));
    setCopyStatus("");
  }

  async function copyComparison() {
    const rows = quotes.flatMap((quote, index) => {
      const total = comparableTotal(quote);
      return [
        quoteName(quote, index),
        `Known total: ${total === null ? "Price not entered" : format.format(total)}`,
        ...stages.map((stage, stageIndex) => `${stage}: ${quote.coverage[stageIndex]}`),
        "",
      ];
    });
    try {
      await navigator.clipboard.writeText(["Pet transport quotes", ...rows].join("\n"));
      setCopyStatus("Comparison copied.");
    } catch {
      setCopyStatus("Your browser could not copy the comparison.");
    }
  }

  return (
    <div className="quote-comparison">
      <label className="quote-currency">
        Comparison currency
        <select value={currency} onChange={(event) => { setCurrency(event.target.value); setCopyStatus(""); }}>
          {["USD", "GBP", "EUR", "ZAR", "CAD", "AUD", "NZD"].map((value) => <option key={value}>{value}</option>)}
        </select>
      </label>
      <p>Convert every quote into the chosen currency before entering amounts. Add only known fees outside the base price.</p>
      <div className="quote-grid">
        {quotes.map((quote, index) => {
          const knownTotal = comparableTotal(quote);
          const unconfirmed = quote.coverage.filter((status) => status === "Unconfirmed").length;
          const excluded = quote.coverage.filter((status) => status === "Excluded").length;
          return (
            <fieldset key={quote.id}>
              <legend>{`Quote ${index + 1}`}</legend>
              <label>
                Provider or route
                <input value={quote.name} maxLength={80} onChange={(event) => update(quote.id, { name: event.target.value })} />
              </label>
              <label>
                Base price ({currency})
                <input type="number" inputMode="decimal" min="0" max="1000000000" step="0.01"
                  value={quote.price} onChange={(event) => {
                    if (event.target.validity.valid) update(quote.id, { price: event.target.value });
                  }} />
              </label>
              <label>
                Known additional fees ({currency})
                <input type="number" inputMode="decimal" min="0" max="1000000000" step="0.01"
                  value={quote.extras} onChange={(event) => {
                    if (event.target.validity.valid) update(quote.id, { extras: event.target.value });
                  }} />
              </label>
              {stages.map((stage, stageIndex) => (
                <label key={stage}>
                  {stage}
                  <select value={quote.coverage[stageIndex]} onChange={(event) => update(quote.id, {
                    coverage: quote.coverage.map((status, index) => index === stageIndex ? event.target.value as Status : status),
                  })}>
                    {statuses.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </label>
              ))}
              <output aria-live="polite">
                {knownTotal === null ? "Enter a base price to calculate the known total." : `Known total: ${format.format(knownTotal)}`}
              </output>
              <p>{unconfirmed} unconfirmed and {excluded} excluded {excluded === 1 ? "service" : "services"}.</p>
              {quotes.length > 2 && (
                <button type="button" className="button secondary" onClick={() => {
                  setQuotes((current) => current.filter(({ id }) => id !== quote.id));
                  setCopyStatus("");
                }}>Remove quote {index + 1}</button>
              )}
            </fieldset>
          );
        })}
      </div>
      <div className="quote-actions">
        {quotes.length < 3 && <button type="button" className="button secondary" onClick={() => {
          setQuotes((current) => [...current, newQuote(nextId)]);
          setNextId((current) => current + 1);
          setCopyStatus("");
        }}>Add a third quote</button>}
        <button type="button" className="button" onClick={copyComparison}>Copy comparison</button>
        <span role="status">{copyStatus}</span>
      </div>
    </div>
  );
}
