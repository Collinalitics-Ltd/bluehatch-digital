import Link from "next/link";
import { ArrowRight, Calculator, FileSpreadsheet, ShieldCheck } from "lucide-react";
import { SalesPreview } from "@/components/SalesPreview";
import "./home.css";

const tools = [
  {
    icon: FileSpreadsheet,
    title: "CSV Data Explorer",
    question: "Which products bring in the most revenue?",
    copy: "Open a CSV, group sales by product or service and compare totals. Export a summary for your next meeting.",
    url: "/tools/data-explorer",
  },
  {
    icon: Calculator,
    title: "Pricing calculator",
    question: "What should you charge for a job?",
    copy: "Add materials, hours and overheads. Set a target margin to see the selling price and profit per job.",
    url: "/tools/pricing-calculator",
  },
];

export default function Home() {
  return (
    <main className="bh">
      <section className="bh-hero">
        <div className="shell bh-grid">
          <div>
            <div className="bh-label">Free tools for small businesses</div>
            <h1>Understand sales.<br /><span>Price with confidence.</span></h1>
            <p>Find out what sells and how much to charge. Explore your sales figures or work out a profitable price in your browser.</p>
            <div className="bh-actions">
              <Link className="button accent" href={tools[0].url}>Explore a CSV <ArrowRight size={17} /></Link>
              <Link className="button" href={tools[1].url}>Calculate a price</Link>
            </div>
            <small><ShieldCheck size={17} /> No sign-up. Your files stay on your device.</small>
          </div>
          <SalesPreview />
        </div>
      </section>
      <section className="shell bh-tools">
        <div className="bh-label">The toolkit</div>
        <h2>Choose a starting point</h2>
        <div className="bh-options">
          {tools.map(({ icon: Icon, title, question, copy, url }) => (
            <Link key={url} href={url}>
              <strong><Icon size={22} />{title}<ArrowRight size={20} /></strong>
              <h3>{question}</h3>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="bh-story">
        <div className="shell">
          <div>
            <h2>What would save you time?</h2>
            <p>BlueHatch Digital is a product studio at Collinalitics Ltd. Tell us about a spreadsheet task you repeat every week.</p>
          </div>
          <Link className="button primary" href="/contact">Suggest a tool <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
