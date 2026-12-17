import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./guide.css";

const calculator = "/tools/pricing-calculator";
const explorer = "/tools/data-explorer";
const enquiry = "mailto:info@collinalitics.co.uk?subject=BlueHatch%20project%20workbook&body=I%20quote%20for%20...%0D%0AThe%20part%20I%20find%20hardest%20is%20...";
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
      ["Worked example", "Try the sales sample", "Use the sample in Data Explorer. Group by Category and sum Revenue. Consulting accounts for £95,300 over six months. How does that compare with Services?", "Download sample CSV", "/sample-sales.csv"],
    ],
  },
  platform: {
    label: "Product roadmap",
    title: "From the first quote to the final hour",
    intro: "We’re building for freelancers and small agencies that agree a fee in advance. The question guiding development is how to spot the work that erodes a margin.",
    action: "Test a quote", href: calculator,
    heading: "Where development stands",
    rows: [
      ["Available now", "Check a fixed fee", "Estimate a selling price, test the effect of extra hours and export the calculation. Review sales separately with Data Explorer.", "View both tools", "/tools"],
      ["Under consideration", "Compare estimates with actual hours", "We’re exploring a downloadable workbook for completed jobs. It would show which projects took longer than quoted and how that changed the margin.", "Review the idea", "/products"],
      ["Research question", "What happens when the brief changes?", "Tell us how you record extra requests or revisions. Please leave out client names, files and confidential figures.", "Share your experience", enquiry],
    ],
  },
  products: {
    label: "Planned products",
    title: "A project review workbook",
    intro: "A proposed spreadsheet for small teams that quote fixed fees. It’s an early concept. There’s no release date, price or pre-order.",
    action: "Give feedback by email", href: enquiry,
    heading: "How it could work",
    rows: [
      ["01 / Estimate", "Record the agreed scope", "Imagine a design studio quotes £600 for a project. It allows 12 hours at an internal cost of £30 an hour, plus £60 in other costs. Estimated profit is £180, a 30% margin.", "Try the calculator", calculator],
      ["02 / Delivery", "Compare the time spent", "Two extra hours of revisions add £60 in labour. At the same £600 fee, profit falls to £120 and the margin falls to 20%.", "Check another scenario", calculator],
      ["03 / Next quote", "Decide what to change", "The studio could include a revision limit or allow 14 hours in the next estimate. At £480 cost, a fee of £685.72 would cover a 30% target margin.", "Tell us what you’d track", enquiry],
    ],
  },
  pricing: {
    label: "Pricing",
    title: "£0 to use both tools",
    intro: "Use the pricing calculator and CSV Data Explorer without a card, account or subscription. No trial period applies during this preview.",
    action: "Open the free tools", href: "/tools",
    heading: "What’s included",
    rows: [
      ["Free", "Project pricing", "Estimate a fee in pounds, compare profit before and after extra hours, and download the results. Keep the file if you need the figures later.", "Calculate a fee", calculator],
      ["Free", "Sales analysis", "Explore a CSV of up to 5 MB and 50 columns. The tool analyses the first 10,000 data rows. Download the summary before leaving the page.", "Open Data Explorer", explorer],
      ["Separate enquiry", "Bespoke reporting", "For a dashboard tailored to your reporting process, contact Collinalitics Ltd to discuss scope and fees. No paid BlueHatch plan is available.", "Discuss reporting", "/contact"],
    ],
  },
};

export function ProductGuide({ page }: { page: keyof typeof guides }) {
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
