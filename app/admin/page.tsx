"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, CalendarDays, CheckCircle2, ClipboardCheck, Users } from "lucide-react";
import Link from "next/link";

type Member = { id: number; name: string; team: string; active: boolean };
const initialMembers: Member[] = [
  { id: 1, name: "Aaron Samuel", team: "Sunday Prayer Team", active: true },
  { id: 2, name: "Esther Mary", team: "Sunday Prayer Team", active: true },
  { id: 3, name: "Daniel Raj", team: "Sunday Prayer Team", active: true },
  { id: 4, name: "Ruth Joseph", team: "Sunday Prayer Team", active: true },
  { id: 5, name: "John Peter", team: "Sunday Prayer Team", active: true },
  { id: 6, name: "Grace David", team: "Sunday Prayer Team", active: true },
];

export default function AdminDemo() {
  const [members] = useState(initialMembers);
  const [attendance, setAttendance] = useState<Record<number, boolean>>({ 1: true, 2: true, 3: false, 4: true });
  const [date, setDate] = useState("2026-12-06");
  const present = useMemo(() => members.filter((m) => attendance[m.id]).length, [members, attendance]);
  const toggle = (id: number) => setAttendance((old) => ({ ...old, [id]: !old[id] }));

  return (
    <main className="admin-shell">
      <header className="admin-top">
        <Link href="/" className="back-link"><ArrowLeft size={17} /> Public website</Link>
        <span className="demo-pill">DEMO ADMIN · SAMPLE DATA</span>
      </header>
      <div className="admin-wrap">
        <div className="admin-heading">
          <div><span className="eyebrow">CHURCHCONNECT MANAGEMENT</span><h1>Prayer Team Attendance</h1><p>Record attendance for approved Prayer Team members only.</p></div>
          <div className="admin-avatar">CC</div>
        </div>
        <section className="stat-grid">
          <article className="stat-card"><Users/><span>Prayer Team members</span><strong>{members.length}</strong><small>Active sample members</small></article>
          <article className="stat-card"><CheckCircle2/><span>Present today</span><strong>{present}</strong><small>Marked present</small></article>
          <article className="stat-card"><ClipboardCheck/><span>Attendance rate</span><strong>{Math.round((present / members.length) * 100)}%</strong><small>For selected date</small></article>
        </section>
        <section className="attendance-panel">
          <div className="panel-head"><div><h2>Attendance register</h2><p>Only members assigned to this Prayer Team appear here.</p></div><label className="date-field"><CalendarDays size={17}/><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label></div>
          <div className="attendance-table">
            <div className="table-row table-label"><span>MEMBER</span><span>TEAM</span><span>ATTENDANCE</span></div>
            {members.map((member) => <div className="table-row" key={member.id}><div className="member-cell"><i>{member.name.split(" ").map((x) => x[0]).join("")}</i><b>{member.name}</b></div><span className="team-name">{member.team}</span><button className={attendance[member.id] ? "status present" : "status absent"} onClick={() => toggle(member.id)}>{attendance[member.id] ? "Present" : "Absent"}</button></div>)}
          </div>
          <div className="panel-foot"><span>Changes are held in this browser demo only.</span><button onClick={() => window.print()} className="print-btn">Print register</button></div>
        </section>
        <p className="admin-notice">Security note: this is a front-end preview. Real attendance will require sign-in, assigned leader permissions, a database and server-enforced access rules before any real member information is entered.</p>
      </div>
      <style jsx>{`
        .admin-shell{min-height:100vh;background:#f8f6fa;color:#281e35;font-family:Arial,sans-serif}.admin-top{height:68px;background:#fff;border-bottom:1px solid #ece6ef;display:flex;align-items:center;justify-content:space-between;padding:0 max(calc((100% - 1080px)/2),24px)}.back-link{display:flex;align-items:center;gap:8px;color:#5d3d82;text-decoration:none;font-size:13px;font-weight:600}.demo-pill{font-size:10px;letter-spacing:1px;color:#8c6b36;background:#f7f0e3;padding:8px 11px;border-radius:20px}.admin-wrap{max-width:1080px;margin:0 auto;padding:48px 24px}.admin-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:28px}.eyebrow{font-size:10px;letter-spacing:2px;color:#b08c53;font-weight:700}.admin-heading h1{font:600 34px Georgia,serif;margin:10px 0}.admin-heading p,.panel-head p{font-size:13px;color:#817889;margin:0}.admin-avatar{width:48px;height:48px;border-radius:14px;background:#eee7f4;color:#5d3d82;display:grid;place-items:center;font-weight:700}.stat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-bottom:22px}.stat-card{background:#fff;border:1px solid #ece6ef;border-radius:9px;padding:20px;display:grid;gap:8px}.stat-card svg{color:#765694}.stat-card span{font-size:12px;color:#756b7d}.stat-card strong{font-size:29px}.stat-card small{font-size:10px;color:#a098a8}.attendance-panel{background:#fff;border:1px solid #ece6ef;border-radius:10px;overflow:hidden}.panel-head{padding:22px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #f0ebf2}.panel-head h2{font:22px Georgia,serif;margin:0 0 7px}.date-field{display:flex;align-items:center;gap:8px;border:1px solid #e8e1eb;padding:9px 11px;border-radius:6px;color:#70528a}.date-field input{border:0;color:#51465b;font-size:12px;outline:none}.table-row{display:grid;grid-template-columns:1.2fr 1fr 130px;align-items:center;gap:15px;padding:13px 22px;border-bottom:1px solid #f2eef3;font-size:12px}.table-label{background:#fbfafc;color:#99909f;font-size:9px;letter-spacing:1px;font-weight:700}.member-cell{display:flex;align-items:center;gap:11px}.member-cell i{width:34px;height:34px;border-radius:50%;background:#f0eaf5;color:#634581;display:grid;place-items:center;font-style:normal;font-size:10px;font-weight:700}.member-cell b{font-size:12px}.team-name{color:#83798b}.status{border:0;border-radius:20px;padding:8px 12px;font-size:11px;font-weight:700;cursor:pointer}.status.present{background:#eaf5ed;color:#39794b}.status.absent{background:#fbeeee;color:#a24c4c}.panel-foot{display:flex;justify-content:space-between;align-items:center;padding:16px 22px;color:#958c9c;font-size:10px}.print-btn{border:1px solid #e5dce9;background:white;color:#5d3d82;padding:8px 12px;border-radius:5px;cursor:pointer}.admin-notice{font-size:11px;line-height:1.7;color:#807689;background:#f0eaf5;border-radius:7px;padding:14px 17px;margin-top:18px}@media(max-width:650px){.admin-wrap{padding:30px 15px}.admin-top{padding:0 15px}.admin-heading h1{font-size:27px}.stat-grid{grid-template-columns:1fr}.panel-head{align-items:flex-start;gap:15px;flex-direction:column}.table-row{grid-template-columns:1fr 100px;gap:10px;padding:12px}.table-label span:nth-child(2),.team-name{display:none}.panel-foot{gap:10px;align-items:flex-start;flex-direction:column}}
      `}</style>
    </main>
  );
}
