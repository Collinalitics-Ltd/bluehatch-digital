import { Professional } from "./Professional";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./guide.css";

const calculator = "/tools/pricing-calculator";
const explorer = "/tools/data-explorer";
const guides = {
  tools: {
    label: "Free tools",
    title: "What are you working on?",
    intro: "Before a project, check the fee. After delivery, compare sales across clients or services. Both tools run in your browser.",
    action: "Check a project fee", href: calculator,
    heading: "Two ways to start",
    rows: [
      ["Before you quote", "Pricing calculator", "Enter your time, labour cost and expenses. Choose a margin, then add extra hours to see what a round of revisions could cost.", "Calculate a fee", calculator],
      ["After you invoice", "CSV Data Explorer", "Open a sales export, group invoices by service and total the revenue. Download a summary. To compare profit, you’ll also need the cost of each job.", "Explore a CSV", explorer],
      ["Project workspace","BlueHatch Professional","Track project costs, generate quotes and download the Excel workbook from Resources.","Open workspace","/products"],
      ["Worked example", "Try the sales sample", "Use the sample in Data Explorer. Group by Category and sum Revenue. Consulting accounts for £95,300 over six months. How does that compare with Services?", "Download sample CSV", "/sample-sales.csv"],
    ],
  },
  platform: {
    label: "BlueHatch Professional",
    title: "From the first quote to the final hour",
    intro: "Follow a fixed-fee project through estimating, delivery and review. Start with the example jobs or create your own private session.",
    action: "Open workspace", href: "/products",
    heading: "How to use the workspace",
    rows: [
      ["01 / Prepare", "Set a fee", "Enter labour, materials and overheads. Check the suggested fee and save a client quotation. Print or save the client copy as a PDF.", "Open quotations", "/products"],
      ["02 / Deliver", "Log the actual work", "Record hours, expenses and overheads under Time & costs. Compare the cost to date with your estimate before agreeing to extra revisions.", "Open workspace", "/products"],
      ["03 / Review", "Check the final margin", "Mark delivered projects complete. Filter the dashboard by client or quote month. Download a backup before leaving or use the Excel template in Resources.", "View dashboard", "/products"],
    ],
  },
  products: null,
  pricing: {
    label: "Pricing",
    title: "Free during preview",
    intro: "Use the pricing calculator and CSV Data Explorer without a card, account or subscription. Professional is also open for evaluation. Save a backup before leaving.",
    action: "Open the free tools", href: "/tools",
    heading: "What’s included",
    rows: [
      ["Free", "Project pricing", "Estimate a fee in pounds, compare profit before and after extra hours, and download the results. Keep the file if you need the figures later.", "Calculate a fee", calculator],
      ["Free", "Sales analysis", "Explore a CSV of up to 5 MB and 50 columns. The tool analyses the first 10,000 data rows. Download the summary before leaving the page.", "Open Data Explorer", explorer],
      ["Preview", "BlueHatch Professional", "Build quotes, track work, review completed projects and download the Excel workbook. This browser edition has no cloud synchronisation or recurring charges.", "Open workspace", "/products"],
      ["Separate enquiry", "Bespoke reporting", "For a dashboard tailored to your reporting process, contact Collinalitics Ltd to discuss scope and fees. No paid BlueHatch plan is available.", "Discuss reporting", "/contact"],
    ],
  },
};

export function ProductGuide({ page }: { page: keyof typeof guides }) {
  if (page === "products") return <Professional />;
  const guide = guides[page];
  return (
    <main className="guide">
      <section className="guide-intro">
        <div className="shell">
          <small>{guide.label}</small>
          <h1>{guide.title}</h1>
          <p>{guide.intro}</p>
          <Link className="button accent" href={guide.href}>{guide.action}</Link>
        </div>
      </section>
      <section className="shell guide-body">
        <h2>{guide.heading}</h2>
        {guide.rows.map(([stage, title, body, action, href]) => (
          <article key={title}>
            <small>{stage}</small>
            <div><h3>{title}</h3><p>{body}</p></div>
            {href.endsWith(".csv") ? <a download href={href}>{action}</a> :
              <Link href={href}>{action}<ArrowRight size={16} /></Link>}
          </article>
        ))}
      </section>
    </main>
  );
}
