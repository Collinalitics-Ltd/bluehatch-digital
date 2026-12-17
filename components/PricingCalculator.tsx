"use client";

import { useState } from "react";
import "./quote.css";

const fields = {
  materials: "Direct costs (£)",
  hours: "Estimated hours",
  hourly: "Labour cost per hour (£)",
  overheads: "Overheads for this job (£)",
  extra: "Extra hours at the same fee",
};
type Field = keyof typeof fields;
const keys = Object.keys(fields) as Field[];
const example = { materials: "20", hours: "12", hourly: "30", overheads: "40", extra: "2" };
const pounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const money = (pence: number) => pounds.format(pence / 100);

export default function PricingCalculator() {
  const [inputs, setInputs] = useState(example);
  const [margin, setMargin] = useState(30);
  const valid = (key: Field) => /^\d+(\.\d{1,2})?$/.test(inputs[key]) && Number(inputs[key]) <= 1000000;
  const value = (key: Field) => Math.round(Number(inputs[key]) * 100);
  const fixed = value("materials") + value("overheads");
  const labour = (hours: number) => Math.round(hours * value("hourly") / 100);
  const cost = fixed + labour(value("hours"));
  const revised = fixed + labour(value("hours") + value("extra"));
  const feeFor = (amount: number) => Math.ceil(amount * 100 / (100 - margin));
  const fee = feeFor(cost);
  const profit = fee - revised;
  const actualMargin = fee ? (profit / fee * 100).toFixed(1) : "0.0";
  const ready = keys.every(valid) && cost > 0;
  const rows = [
    ["Estimated cost", money(cost)],
    ["Expected profit", money(fee - cost)],
    ["Markup on cost", ((fee - cost) / cost * 100).toFixed(1) + "%"],
    ["Cost with extra time", money(revised)],
    ["Profit at the same fee", money(profit)],
    ["Margin at the same fee", actualMargin + "%"],
    ["Fee to keep target margin", money(feeFor(revised))],
  ];

  function download() {
    const data = [
      ["BlueHatch estimate", "Value"],
      ...keys.map(key => [fields[key], inputs[key]]),
      ["Target margin", margin + "%"],
      ["Suggested fee", money(fee)],
      ...rows,
    ];
    const csv = data.map(row => row.map(cell => '"' + cell + '"').join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "BlueHatch-estimate.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="calc-grid quote">
      <section className="calc-panel">
        <span className="eyebrow">Fixed-fee projects</span>
        <h2>What will the job cost?</h2>
        <p>Start with the example or enter your own figures. Use your cost per hour, excluding profit.</p>
        {keys.map(key => (
          <div className="field" key={key}>
            <label htmlFor={key}>{fields[key]}</label>
            <input id={key} type="number" min="0" max="1000000" step="0.01"
              value={inputs[key]} aria-invalid={!valid(key)}
              onChange={event => setInputs({ ...inputs, [key]: event.target.value })} />
          </div>
        ))}
        <div className="field">
          <label htmlFor="margin">Target margin · {margin}%</label>
          <input className="input-range" id="margin" type="range" min="5" max="80"
            value={margin} onChange={event => setMargin(Number(event.target.value))} />
        </div>
        <button type="button" className="button outline" onClick={() => { setInputs(example); setMargin(30); }}>Reset example</button>
      </section>
      <section className="calc-result">
        <span className="eyebrow">Suggested fixed fee</span>
        <div aria-live="polite">
          {ready ? <>
            <strong>{money(fee)}</strong>
            <p>{profit < 0 ? "The extra time would put this job at a loss." :
              "At the same fee, the extra time would leave a margin of " + actualMargin + "%."}</p>
            <dl>{rows.map(([label, amount]) => (
              <div key={label}><dt>{label}</dt><dd>{amount}</dd></div>
            ))}</dl>
          </> : <p>Use values from 0 to 1,000,000 with up to two decimal places. Estimated cost must be above zero.</p>}
        </div>
        <button className="button accent" type="button" disabled={!ready} onClick={download}>Download estimate (CSV)</button>
        <p>The fee is cost divided by one minus the target margin, rounded up to the next penny where needed. Extra time uses the same hourly cost. Figures exclude VAT and tax.</p>
      </section>
    </div>
  );
}
