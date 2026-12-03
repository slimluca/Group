"use client";

import { useState } from "react";

const prompts = [
  { name: "Dog’s name", placeholder: "Name and anything needed to identify the dog" },
  { name: "Care dates and handover", placeholder: "Drop-off, collection and who has the lead or keys" },
  { name: "Meals and water", placeholder: "Times, amount, usual food and where it is kept" },
  { name: "Walks and toilet breaks", placeholder: "Times, usual route and equipment" },
  { name: "Rest, household routine and triggers", placeholder: "Quiet area, secure doors and situations to avoid" },
  { name: "Care instructions from your vet", placeholder: "Where the current written instructions are kept" },
  { name: "Owner and backup contacts", placeholder: "Who to reach and in what order" },
  { name: "Vet and out-of-hours contact", placeholder: "Practice name, number and emergency arrangements" },
];

export function DogSitterInstructions() {
  const [values, setValues] = useState<string[]>([]);
  const [status, setStatus] = useState("");

  function instructions() {
    return [
      "DOG SITTER INSTRUCTIONS",
      ...prompts.map((prompt, index) => `${prompt.name}\n${values[index]?.trim() || "____________________________"}`),
    ].join("\n\n");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(instructions());
      setStatus("Instructions copied.");
    } catch {
      setStatus("Copy is unavailable in this browser. You can download the text file.");
    }
  }

  function download() {
    const file = URL.createObjectURL(new Blob([instructions()], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = file;
    link.download = "dog-sitter-instructions.txt";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(file), 1000);
    setStatus("Instructions downloaded.");
  }

  return (
    <div className="sitter-instructions">
      <p>Fill in the sections you need, or download a blank template. Entries stay on this page until you copy or download them.</p>
      <div className="sitter-fields">
        {prompts.map(({ name, placeholder }, index) => (
          <label key={name}>
            {name}
            <textarea rows={3} maxLength={700} value={values[index] ?? ""} placeholder={placeholder}
              onChange={(event) => {
                const value = event.target.value;
                setValues((previous) => prompts.map((_, i) => i === index ? value : previous[i] ?? ""));
                setStatus("");
              }} />
          </label>
        ))}
      </div>
      <div className="sitter-actions">
        <button className="button" type="button" onClick={download}>Download text file</button>
        <button className="button secondary" type="button" onClick={copy}>Copy instructions</button>
        <span role="status">{status}</span>
      </div>
    </div>
  );
}
