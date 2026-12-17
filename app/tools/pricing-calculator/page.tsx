import {PageHero} from "@/components/PageHero";
import PricingCalculator from "@/components/PricingCalculator";
import {Banner} from "@/components/Banner";
export const metadata={title:"Pricing & Profit Calculator"};
export default function PricingCalculatorPage(){return <main><PageHero eyebrow="FREE TOOL / PRICING CALCULATOR" title={<>What if the job<br/><span style={{color:"#32888d"}}>takes longer?</span></>} description="Estimate a fixed fee and see how extra hours affect your profit. This planning tool does not provide financial advice."/><section className="section tinted"><div className="shell"><PricingCalculator/></div></section><Banner title="Got a spreadsheet full of numbers?" description="Try our free Data Explorer to understand what your figures are telling you." href="/tools/data-explorer" cta="Open Data Explorer"/></main>;}
