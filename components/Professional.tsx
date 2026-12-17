"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Download, Plus, Printer, ArrowUpRight } from "lucide-react";
import { blank, gbp, percent, report, restore, samples, saveFile, states, today, totals, valid } from "./projects";
import type { Project } from "./projects";
import "./professional.css";

const stages = ["Dashboard","Project register","Quotation","Time & costs","Resources"];
const labels = ["Labour hours","Cost per hour (£)","Materials (£)","Overheads (£)","Margin target (%)","Agreed or proposed fee (£)"];
const amounts = ["hours","rate","materials","overhead","target","fee"] as const;
const sum = (rows:Project[],f:(p:Project)=>number) => rows.reduce((v,p)=>v+f(p),0);
function Metrics({values}:{values:string[][]}) {
  return <dl className="pro-metrics">{values.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>;
}

export function Professional(){
  const [demo,setDemo]=useState(true);
  const [jobs,setJobs]=useState<Project[]>(samples);
  const [tab,setTab]=useState(0);
  const [idx,setIdx]=useState(0);
  const [draft,setDraft]=useState<Project>(samples[0]);
  const [filter,setFilter]=useState("");
  const [month,setMonth]=useState("");
  const [status,setStatus]=useState("All");
  const [message,setMessage]=useState("");
  const [dirty,setDirty]=useState(false);
  const [changed,setChanged]=useState(false);
  const [preview,setPreview]=useState(false);
  const input=useRef<HTMLInputElement>(null);
  const form=useRef<HTMLFormElement>(null);
  const active=jobs[idx];
  const numbers=totals(draft);
  const rows=jobs.filter(p=>(!month||p.date.startsWith(month))&&
    (p.name+" "+p.client+" "+p.ref).toLowerCase().includes(filter.toLowerCase()));
  const done=rows.filter(p=>p.status==="Complete");
  const fees=sum(done,p=>p.fee),profit=sum(done,p=>totals(p).profit);
  const visible=rows.filter(p=>status==="All"||p.status===status);
  const months=Array.from(new Set(jobs.map(p=>p.date.slice(0,7)))).sort().reverse();

  useEffect(()=>{
    const warn=(e:BeforeUnloadEvent)=>{if(changed||dirty){e.preventDefault(); e.returnValue=true}};
    window.addEventListener("beforeunload",warn);
    const guard=(event:MouseEvent)=>{
      const link=event.target instanceof Element ? event.target.closest("a") : null;
      if(!link || link.hasAttribute("download") || link.target==="_blank" ||
        event.ctrlKey || event.metaKey || event.shiftKey || !(changed||dirty))return;
      if(!window.confirm("Leave this workspace? Edits since your last backup will be lost.")){
        event.preventDefault();
        event.stopPropagation();
      }
    };
    document.addEventListener("click",guard,true);
    return ()=>{
      window.removeEventListener("beforeunload",warn);
      document.removeEventListener("click",guard,true);
    };
  },[changed,dirty]);

  function navigate(next:number,index=idx) {
    if(dirty&&!window.confirm("Discard unsaved quote edits?"))return;
    if((next===2||next===3)&&!jobs[index]){next=2;index=-1}
    setIdx(index);setDraft(jobs[index]||{...blank,date:today()});setTab(next);
    setDirty(false);setPreview(false);setMessage("");setStatus("All");
  }
  function replace(data:Project[],example=false){
    if((changed||dirty)&&!window.confirm("Replace current work? Download a backup first if you need to keep it."))return;
    setJobs(data);setIdx(data.length?0:-1);setDraft(data[0]||{...blank,date:today()});
    setDemo(example);setChanged(false);setDirty(false);setMessage("");setPreview(false);
    setFilter("");setMonth("");setStatus("All");setTab(data.length?0:2);
  }
  function save(next:Project){
    if(!valid(next)){setMessage("Check the fields. Enter a project, client, reference and positive fee. Log time or costs before marking a job complete.");return}
    if(jobs.some((j,i)=>i!==idx&&j.ref.trim().toLowerCase()===next.ref.trim().toLowerCase())){
      setMessage("Choose a unique quote reference.");return;
    }
    if(idx<0&&jobs.length>=500){setMessage("This workspace holds 500 projects. Back up before starting a new one.");return}
    const index=idx<0?jobs.length:idx;
    const copy=[...jobs];copy[index]=next;
    setJobs(copy);setIdx(index);setDraft(next);setDirty(false);setChanged(true);
    setMessage("Saved in this session. Download a backup before leaving.");setMonth("");setFilter("");
  }
  function update(values:Partial<Project>){
    setDraft({...draft,...values});setDirty(true);setMessage("");setPreview(false);
  }
  const start=()=>demo?replace([]):navigate(2,-1);
  const choose=<label>Project<select value={idx} onChange={e=>navigate(tab,Number(e.target.value))}>
    {idx<0&&<option value="-1">New quote</option>}
    {jobs.map((p,i)=><option key={p.ref} value={i}>{p.ref} · {p.name}</option>)}
  </select></label>;
  return <main className="pro">
    <section className="pro-top"><div className="shell">
      <div className="pro-line"><div><small>BLUEHATCH PROFESSIONAL</small><h1>{stages[tab]}</h1></div>
      <div className="pro-line">
        <button onClick={()=>input.current?.click()}>Open backup</button>
        <input hidden type="file" accept=".json" ref={input} onChange={async e=>{
          const file=e.target.files?.[0];e.target.value="";if(!file)return;
          try {if(file.size>25000000)throw Error();replace(restore(await file.text()))}
          catch {setMessage("Unable to open this backup. Choose a valid BlueHatch JSON file under 25 MB. Your work is unchanged.")}
        }}/>
        <button disabled={!jobs.length||dirty} onClick={()=>{
          const data=JSON.stringify({version:1,jobs});
          if(new Blob([data]).size>25000000){setMessage("Backup exceeds 25 MB. Reduce the size of your notes before exporting.");return}
          saveFile("BlueHatch-"+today()+".json",data,"application/json");setChanged(false);setMessage("Backup requested. Check your downloads before leaving.");
        }}><Download size={16}/>Backup</button>
        <button className="pro-new" onClick={start}><Plus size={17}/>{demo?"Start my workspace":"New quote"}</button>
      </div></div>
      <nav aria-label="Professional workspace">{stages.map((s,i)=><button key={s} aria-current={tab===i?"page":undefined} onClick={()=>navigate(i,i===3&&idx<0?0:idx)}>{s}</button>)}</nav>
    </div></section>
    <div className="shell pro-body">
      <p className="pro-note">{demo?<b>Example data. Start your workspace for real projects. </b>:<b>Session only. </b>}
        Save edits and download a backup before leaving. Keep backups private. Figures in GBP excluding VAT.</p>
      {message&&<p role="status" className="pro-notice">{message}</p>}
      {tab<2&&<>
        <div className="pro-line pro-filters">
          <label>Find a project<input type="search" value={filter} placeholder="Client, name or reference" onChange={e=>setFilter(e.target.value)}/></label>
          <label>Quote month<select value={month} onChange={e=>setMonth(e.target.value)}><option value="">All months</option>{months.map(m=><option key={m}>{m}</option>)}</select></label>
          {tab===1&&<label>Status<select value={status} onChange={e=>setStatus(e.target.value)}>{["All",...states].map(s=><option key={s}>{s}</option>)}</select></label>}
          <button disabled={!visible.length} onClick={()=>report(visible)}><Download size={16}/>Export report</button>
        </div>
        {tab===0&&<>
          <Metrics values={[[ "Completed fees",gbp(fees)],["Completed profit",gbp(profit)],["Overall margin",percent(profit,fees)],["Open quotes",gbp(sum(rows.filter(p=>p.status==="Quoted"),p=>p.fee))]]}/>
          <div className="pro-split"><section><h2>Project costs against fees</h2>
            <p>Completed work · {done.length} projects · {gbp(fees-profit)} total cost</p>
            {!done.length&&<p>Complete a project to compare its costs with the agreed fee.</p>}
            {done.map(p=>{const n=totals(p);return <div className="pro-bar" key={p.ref}>
              <div className="pro-line"><b>{p.name}</b><span>{gbp(n.actual)} of {gbp(p.fee)}</span></div>
              <div><i style={{width:Math.min(100,100*n.actual/p.fee)+"%",background:n.profit<0?"#ba433b":"#396bbc"}}/></div>
              <small>{n.profit<0?"Loss":"Profit"} {gbp(Math.abs(n.profit))} · {percent(n.profit,p.fee)} margin</small>
            </div>})}
          </section><section><h2>Delivery review</h2>
            <p>Active work · {gbp(sum(rows.filter(p=>p.status==="Active"),p=>p.fee))} in agreed fees</p>
            <h3>Above estimated cost</h3>
            {rows.filter(p=>totals(p).variance>0).map(p=><button className="pro-alert" key={p.ref} onClick={()=>navigate(3,jobs.indexOf(p))}>{p.name} · +{gbp(totals(p).variance)} <ArrowUpRight size={16}/></button>)}
            {!rows.some(p=>totals(p).variance>0)&&<p>No cost overruns recorded.</p>}
            <h3>Below target margin</h3>
            {done.filter(p=>totals(p).profit*100<p.target*p.fee).map(p=><p key={p.ref}>{p.name} · {percent(totals(p).profit,p.fee)} vs {p.target}%</p>)}
            {!done.some(p=>totals(p).profit*100<p.target*p.fee)&&<p>No completed projects below target.</p>}
          </section></div>
        </>}
        <section className="pro-list"><h2>Projects · {visible.length}</h2>
          {!visible.length&&<p>No projects match. Clear your filters or start a new quote.</p>}
          {visible.map(p=><div key={p.ref} className="pro-line">
            <div><b>{p.name}</b><p>{p.ref} · {p.client} · {p.date}</p></div>
            <span>{p.status}</span><b>{gbp(p.fee)}</b>
            <button onClick={()=>navigate(2,jobs.indexOf(p))}>Edit quote</button>
            <button onClick={()=>navigate(3,jobs.indexOf(p))}>View costs</button>
          </div>)}
        </section>
      </>}
      {tab===2&&<>
        {jobs.length>0&&choose}
        <div className="pro-split">
          <form ref={form} onSubmit={e=>{e.preventDefault();save(draft)}}>
            <h2>Quote details</h2>
            <div className="pro-fields">
              {(["business","client","name","ref","date"] as const).map((key,i)=><label key={key}>
                {["Your business","Client","Project name","Reference","Quote date"][i]}
                <input required maxLength={120} type={key==="date"?"date":"text"} value={draft[key]} onChange={e=>update({[key]:e.target.value})}/>
              </label>)}
              <label>Status<select value={draft.status} onChange={e=>update({status:e.target.value as Project["status"]})}>{states.map(s=><option key={s}>{s}</option>)}</select></label>
            </div>
            <label>Scope and deliverables<textarea required maxLength={2000} value={draft.scope} onChange={e=>update({scope:e.target.value})}/></label>
            <label>Validity and payment terms<textarea maxLength={2000} value={draft.terms} onChange={e=>update({terms:e.target.value})}/></label>
            <h3>Internal costs</h3><p>Changing your hourly cost also recalculates previous time entries for this job.</p>
            <div className="pro-fields">{amounts.map((k,i)=><label key={k}>{labels[i]}
              <input type="number" required min={k==="fee"?0.01:0} max={k==="target"?95:1000000} step={k==="target"?1:0.01}
                value={Number.isNaN(draft[k])?"":draft[k]} onChange={e=>update({[k]:e.target.valueAsNumber})}/>
            </label>)}</div>
            <div className="pro-line"><button className="pro-primary">Save project</button>
              {dirty&&<button type="button" onClick={()=>navigate(2)}>Discard edits</button>}
            </div>
            {message&&<p>{message}</p>}
          </form>
          <section><h2>Fee review</h2>
            {amounts.every(k=>Number.isFinite(draft[k])&&draft[k]>=0)&&draft.target<=95?<>
              <p>Estimated cost · {gbp(numbers.planned)}</p>
              <h3>Suggested fee at {draft.target}%</h3><div className="pro-amount">{gbp(numbers.suggested)}</div>
              <button disabled={!numbers.suggested||numbers.suggested>1000000} onClick={()=>update({fee:numbers.suggested})}>Use suggested fee</button>
              <p>Expected profit at entered fee · {gbp(draft.fee-numbers.planned)} ({percent(draft.fee-numbers.planned,draft.fee)})</p>
            </>:<p>Enter non-negative costs and a target between 0% and 95%.</p>}
            <h3>Client copy</h3><p>Save the quote, then preview it without internal costs or margin. Check details before sharing.</p>
            <button disabled={dirty||!active||!draft.business.trim()||!draft.scope.trim()} onClick={()=>setPreview(!preview)}>{preview?"Close preview":"Preview quote"}</button>
            {preview&&<button onClick={()=>window.print()}><Printer size={16}/>Print / Save PDF</button>}
            {active&&!dirty&&<><h3>Project actions</h3><button onClick={()=>navigate(3)}>Record time and costs</button>
            <button onClick={()=>{setIdx(-1);setDraft({...active,ref:"",date:today(),entries:[],status:"Quoted"});setDirty(true);setPreview(false)}}>Duplicate quote</button>
            <button onClick={()=>{
              if(!confirm("Remove this project and its entries from this session?"))return;
              const rest=jobs.filter((_,i)=>i!==idx);setJobs(rest);setIdx(rest.length?0:-1);setDraft(rest[0]||{...blank,date:today()});setTab(1);setChanged(true);setPreview(false);setMessage("");
            }}>Remove project</button></>}
          </section>
        </div>
        {preview&&<article className="pro-paper">
          <div className="pro-line"><h2>{draft.business}</h2><b>QUOTATION · {draft.ref}</b></div>
          <p>{draft.date}</p><h3>Prepared for {draft.client}</h3><h2>{draft.name}</h2>
          <p>{draft.scope}</p><hr/><div className="pro-line"><b>Fixed fee excluding VAT</b><h2>{gbp(draft.fee)}</h2></div>
          {draft.terms&&<><h3>Terms</h3><p>{draft.terms}</p></>}
        </article>}
      </>}
      {tab===3&&active&&<>
        {choose}
        <Metrics values={[["Actual hours",String(numbers.hours)],["Cost to date",gbp(numbers.actual)],["Planned cost",gbp(numbers.planned)],["Fee less costs",gbp(numbers.profit)]]}/>
        <div className="pro-split">
          <form key={idx} onSubmit={e=>{
            e.preventDefault();const f=new FormData(e.currentTarget);
            const entry={detail:String(f.get("detail")),date:String(f.get("date")),hours:Number(f.get("hours")),expense:Number(f.get("expense"))};
            if(!entry.hours&&!entry.expense){setMessage("Enter hours or a cost.");return}
            if(active.entries.length>=1000){setMessage("Maximum 1,000 entries per project.");return}
            save({...active,status:active.status==="Quoted"?"Active":active.status,entries:[...active.entries,entry]});e.currentTarget.reset();
          }}>
            <h2>Record work</h2><p>Labour costs {gbp(active.rate)} per hour. Include actual overheads and materials in expenses. Logging work starts a quoted project.</p>
            <label>Work date<input required name="date" type="date" defaultValue={today()}/></label>
            <label>Activity or expense<input required maxLength={160} name="detail"/></label>
            <div className="pro-fields">{["hours","expense"].map(k=><label key={k}>{k==="hours"?"Hours worked":"Expense (£)"}<input required name={k} type="number" min="0" max="1000000" step="0.01" defaultValue="0"/></label>)}</div>
            <button className="pro-primary">Add entry</button>
          </form>
          <section><h2>{active.name}</h2>
            <p>{active.status} · {gbp(active.fee)} fee · {gbp(numbers.expenses)} expenses</p>
            <p>{gbp(Math.abs(numbers.variance))} {numbers.variance>0?"above":"within"} budget · {percent(numbers.profit,active.fee)} margin to date</p>
            <button disabled={!active.entries.length} onClick={()=>save({...active,status:active.status==="Complete"?"Active":"Complete"})}>{active.status==="Complete"?"Reopen job":"Mark complete"}</button>
            {active.entries.map((entry,i)=><div className="pro-entry" key={i}><b>{entry.detail}</b><p>{entry.date} · {entry.hours} h · {gbp(entry.expense)}</p>
              <button disabled={active.status==="Complete"&&active.entries.length===1} onClick={()=>{if(confirm("Remove this entry?"))save({...active,entries:active.entries.filter((_,j)=>i!==j)})}}>Remove entry</button></div>)}
          </section>
        </div>
      </>}
      {tab===4&&<div className="pro-split"><section><h2>Project profitability workbook</h2>
        <p>Editable Excel workbook with a margin planner, 100 project rows and an overview. Replace the three sample jobs before use. This is a separate template, independent of your session.</p>
        <a download="BlueHatch-Workbook.xlsx" href="/BlueHatch-Workbook.xlsx">Download Excel workbook</a>
        <h3>Your project data</h3><p>Use Backup to save projects and entries as JSON. Open backup restores them. A report CSV contains summary figures only.</p>
        <button disabled={!jobs.length} onClick={()=>report(jobs)}>Download all projects as CSV</button></section>
        <section><h2>Other tools</h2><p>Back up before leaving this workspace. Reports and quotes exclude tax. Verify your inputs before relying on results.</p>
        <Link href="/tools/data-explorer">CSV Data Explorer</Link>
        <Link href="/tools/pricing-calculator">Pricing and overrun calculator</Link>
        <h3>Practice workspace</h3><button onClick={()=>replace(samples,true)}>Load examples</button>
        <button onClick={()=>replace([])}>Start empty</button>
        </section></div>}
    </div>
  </main>
}
