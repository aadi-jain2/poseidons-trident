"use client";

import { useState } from "react";
import { estimate } from "@/lib/cost";
import styles from "./CostSheet.module.css";

const fields = [
  "Number of batches",
  "Dry carrier required per batch (kg)",
  "New carrier price (USD/kg)",
  "Carrier collected (% of charge)",
  "Fit for reuse (% of collected carrier)",
  "Other costs per batch (USD)",
  "Oil removed per batch (kg)",
  "Alternative treatment (USD/kg of oil removed)",
];
const amount = new Intl.NumberFormat("en-US", { maximumSignificantDigits: 5 });
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 4 });

export default function CostSheet() {
  const [inputs, setInputs] = useState<string[]>(() => fields.map(() => ""));
  const result = estimate(inputs.map(v => v.trim() === "" ? NaN : Number(v)));
  return (
    <div className={styles.sheet}>
      <div className={styles.inputs}>
        {fields.map((name, i) => (
          <label key={name}>
            {name}
            <input type="number" min={i === 0 ? 1 : 0} step={i === 0 ? 1 : "any"}
              max={i === 3 || i === 4 ? 100 : undefined}
              value={inputs[i]} onChange={e => {
                const next = [...inputs];
                next[i] = e.currentTarget.value;
                setInputs(next);
              }} />
          </label>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className={styles.output}>
        {result ? (
          <>
            <p>Estimated cost per kg of oil removed</p>
            <strong>{usd.format(result.unit)}</strong>
            <p>{amount.format(result.fresh)} kg of new carrier · {usd.format(result.material)} in materials · {usd.format(result.total)} total</p>
            <p>{result.ceiling < 0
              ? "New material alone costs more than the alternative."
              : "To match the alternative, other costs can reach " + usd.format(result.ceiling) + " per batch."}</p>
          </>
        ) : (
          <p>Enter all eight assumptions. Use whole batches, positive masses, nonnegative costs and percentages from zero to one hundred.</p>
        )}
      </div>
      <button type="button" onClick={() => setInputs(fields.map(() => ""))}>Clear assumptions</button>
    </div>
  );
}
