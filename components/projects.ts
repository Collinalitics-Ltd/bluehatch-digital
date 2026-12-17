export const states = ["Quoted", "Active", "Complete"] as const;
export type Entry = { date: string; detail: string; hours: number; expense: number };
export type Project = {
  name: string; client: string; business: string; ref: string; date: string;
  scope: string; terms: string; status: typeof states[number];
  hours: number; rate: number; materials: number; overhead: number;
  target: number; fee: number; entries: Entry[];
};
export const today = () => new Date().toLocaleDateString("sv-SE");
export const blank: Project = {
  name: "", client: "", business: "", ref: "", date: "", scope: "", terms: "",
  status: "Quoted", hours: 0, rate: 0, materials: 0, overhead: 0, target: 30, fee: 0, entries: []
};
export const samples: Project[] = [
  { ...blank, name:"Identity refresh", client:"Fern Studio", business:"Example Design Ltd",
    ref:"Q-001", date:"2026-01-12", scope:"Visual identity and one round of revisions.",
    terms:"Payment within 14 days of delivery.", status:"Complete", hours:12, rate:30,
    materials:20, overhead:40, fee:600, entries:[
      {date:"2026-01-15",detail:"Design and materials",hours:12,expense:20},
      {date:"2026-01-17",detail:"Revisions and overheads",hours:2,expense:40}] },
  { ...blank, name:"Web design", client:"Pine Works", business:"Example Design Ltd",
    ref:"Q-002", date:"2026-02-02", scope:"Design five web pages.", status:"Complete",
    hours:40,rate:35,materials:120,overhead:80,fee:2400,
    entries:[{date:"2026-02-20",detail:"Delivery and project costs",hours:36,expense:180}] },
  { ...blank,name:"Report design",client:"Oak Studio",business:"Example Design Ltd",
    ref:"Q-003", date:"2026-03-06", scope:"Layout for a 20-page report.",hours:22,
    rate:35,materials:50,overhead:30,fee:1250 }
];

export const round = (v:number) => Math.round((v + Number.EPSILON)*100)/100;
export const gbp = (v:number) => v.toLocaleString("en-GB",{style:"currency",currency:"GBP"});
export const percent = (profit:number,fee:number) => fee ? (100*profit/fee).toFixed(1)+"%" : "—";
export function totals(p:Project) {
  const hours = round(p.entries.reduce((n,x)=>n+x.hours,0));
  const expenses = round(p.entries.reduce((n,x)=>n+x.expense,0));
  const planned = round(p.hours*p.rate+p.materials+p.overhead);
  const actual = round(hours*p.rate+expenses);
  const suggested = Math.ceil(Math.round(planned*100)*100/(100-p.target))/100;
  return {hours,expenses,planned,actual,suggested,profit:round(p.fee-actual),variance:round(actual-planned)};
}
const validNumber = (v:unknown) => typeof v==="number" && Number.isFinite(v) && v>=0 && v<=1000000 && round(v)===v;
const validText = (v:unknown) => typeof v==="string" && v.length<=2000;
const validDate = (s:string) => /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s;
export function valid(p:Project) {
  return !!p && [p.name,p.business,p.client,p.ref,p.scope,p.terms].every(validText) &&
    p.name.trim() && p.business.trim() && p.scope.trim() && p.client.trim() && p.ref.trim() && validDate(p.date) && states.includes(p.status) &&
    [p.rate,p.hours,p.materials,p.overhead,p.target,p.fee].every(validNumber) &&
    p.fee>0 && Number.isInteger(p.target) && p.target<=95 &&
    Array.isArray(p.entries) && p.entries.length<=1000 && (p.status!=="Complete" || p.entries.length>0) &&
    p.entries.every(e=>e && validText(e.detail) && validDate(e.date) && validNumber(e.hours) && validNumber(e.expense));
}
export function restore(source:string):Project[] {
  const data=JSON.parse(source);
  if(data?.version!==1 || !Array.isArray(data.jobs) || !data.jobs.length || data.jobs.length>500 ||
    !data.jobs.every(valid) || new Set(data.jobs.map((p:Project)=>p.ref.trim().toLowerCase())).size!==data.jobs.length)
    throw Error("Invalid backup");
  return data.jobs;
}
export function saveFile(name:string,content:string,type:string) {
  const url=URL.createObjectURL(new Blob([content],{type}));
  const a=document.createElement("a");
  a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),2000);
}
export function report(jobs:Project[]) {
  const safe=(x:string|number)=>{
    let text=String(x);
    if(typeof x==="string" && /^\s*[=+@-]/.test(text)) text="'"+text;
    return '"'+text.replaceAll('"','""')+'"';
  };
  const rows:(string|number)[][]=[["Reference","Client","Project","Date","Status","Fee GBP","Planned cost","Actual hours","Actual cost","Completed profit","Margin %","Over plan"]];
  for(const p of jobs){
    const t=totals(p),done=p.status==="Complete";
    rows.push([p.ref,p.client,p.name,p.date,p.status,p.fee,t.planned,t.hours,t.actual,
      done?t.profit:"",done?percent(t.profit,p.fee):"",done?t.variance:""]);
  }
  saveFile("BlueHatch-report.csv","\uFEFF"+rows.map(row=>row.map(safe).join(",")).join("\r\n"),"text/csv");
}
