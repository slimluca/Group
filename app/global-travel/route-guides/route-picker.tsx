"use client";

import type { ReactNode } from "react";
import { useState } from "react";

export function RoutePicker({ routes }: {
  routes: { departure: string; slug: string; content: ReactNode }[];
}) {
  const [departure, setDeparture] = useState("");
  const departures = [...new Set(routes.map((route) => route.departure))].sort();
  const visible = departure ? routes.filter((route) => route.departure === departure) : routes;

  return (
    <>
      <div hidden ref={(element) => { if (element) element.hidden = false; }}>
          <p>
            <label htmlFor="route-departure">Filter guides by where you are travelling from</label>
            <br />
            <select
              id="route-departure"
              value={departure}
              onChange={(event) => setDeparture(event.currentTarget.value)}
              style={{ font: "inherit", padding: "0.55rem", maxWidth: "100%" }}
            >
              <option value="">All guides</option>
              {departures.map((country) => <option key={country}>{country}</option>)}
            </select>
          </p>
          <p role="status">{visible.length} {visible.length === 1 ? "guide" : "guides"}</p>
      </div>
      {visible.map(({ slug, content }) => <section key={slug}>{content}</section>)}
    </>
  );
}
