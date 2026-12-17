"use client";

import { useState } from "react";
import { Download, TrendingUp } from "lucide-react";

// Monthly totals for all three categories in public/sample-sales.csv.
const sales = [
  { month: "Jan", Revenue: 28100, Orders: 226 },
  { month: "Feb", Revenue: 31700, Orders: 264 },
  { month: "Mar", Revenue: 33500, Orders: 282 },
  { month: "Apr", Revenue: 38700, Orders: 316 },
  { month: "May", Revenue: 42200, Orders: 344 },
  { month: "Jun", Revenue: 46500, Orders: 372 },
];
const metrics = ["Revenue", "Orders"] as const;

export function SalesPreview() {
  const [metric, setMetric] = useState<typeof metrics[number]>("Revenue");
  const values = sales.map(row => row[metric]);
  const total = values.reduce((sum, value) => sum + value, 0);
  const growth = (values[5] / values[0] - 1) * 100;
  const format = (n: number) => (metric === "Revenue" ? "£" : "") + n.toLocaleString("en-GB");
  const limit = metric === "Revenue" ? 50000 : 400;

  return (
    <section className="bh-chart" aria-label="Sample sales data">
      <div className="bh-chart-head">
        <strong>Sales overview</strong>
        <div role="group" aria-label="Chart metric">
          {metrics.map(key => (
            <button key={key} type="button" aria-pressed={metric === key} onClick={() => setMetric(key)}>{key}</button>
          ))}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="bh-total">{format(total)} <span><TrendingUp size={16} /> {growth.toFixed(1)}% Jan to Jun</span></div>
        <div>Six-month {metric.toLowerCase()} total</div>
      </div>
      <ol>
        {sales.map(row => (
          <li key={row.month}>
            <span>{format(row[metric])}</span>
            <i style={{ height: (row[metric] / limit * 72) + "%" }} />
            {row.month}
          </li>
        ))}
      </ol>
      <div className="bh-chart-foot">Sample data <a href="/sample-sales.csv" download><Download size={15} />Download CSV</a></div>
    </section>
  );
}
