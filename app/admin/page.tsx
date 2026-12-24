"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft, BarChart3,   CircleUserRound, FileImage, FileText,
  GraduationCap, LogOut, MessageSquare, Pencil, Plus, Search, Trash2, Users, X,
} from "lucide-react";

type Enquiry = {
  id: string; studentName: string; parentName: string; phone: string; targetClass: string;
  address: string; question: string | null; source: string; status: string; createdAt: string;
};
type Notice = { id: string; slug: string; title: string; description: string; summary: string; content: string; imageUrl: string | null; isPinned: boolean; category: string; published: boolean; date: string };
type Gallery = { id: string; title: string; category: string; imageUrl: string; altText: string; published: boolean };
type FAQ = { id: string; question: string; answer: string; category: string; published: boolean };
type AdminData = { enquiries: Enquiry[]; notices: Notice[]; gallery: Gallery[]; faqs: FAQ[] };
type Tab = "enquiries" | "notices" | "gallery" | "faqs";
type RecordItem = Notice | Gallery | FAQ;

const emptyData: AdminData = { enquiries: [], notices: [], gallery: [], faqs: [] };
const tabLabels: Record<Tab, string> = { enquiries: "Enquiries", notices: "Notices", gallery: "Gallery", faqs: "FAQs" };

const fieldsByTab: Record<Exclude<Tab, "enquiries">, Array<{ name: string; label: string; type?: string; required?: boolean }>> = {
  notices: [
    { name: "title", label: "Notice title" }, { name: "description", label: "Description", type: "textarea" },
    { name: "category", label: "Category" }, { name: "imageUrl", label: "Image URL (optional)", type: "url", required: false },
  ],
  gallery: [
    { name: "title", label: "Photo title" }, { name: "category", label: "Category" },
    { name: "imageUrl", label: "Image URL" }, { name: "altText", label: "Accessible alt text" },
  ],
  faqs: [
    { name: "question", label: "Question" }, { name: "answer", label: "Answer", type: "textarea" },
    { name: "category", label: "Category" },
  ],
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<AdminData>(emptyData);
  const [tab, setTab] = useState<Tab>("enquiries");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [editor, setEditor] = useState<{ id?: string; values: Record<string, string | boolean> } | null>(null);

  const loadData = useCallback(async () => {
    setError("");
    const response = await fetch("/api/admin");
    if (response.status === 401) {
      setAuthenticated(false);
      setLoading(false);
      return;
    }
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load the dashboard.");
    setData(result as AdminData);
    setAuthenticated(true);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch("/api/admin");
        if (!active) return;
        if (response.status === 401) {
          setAuthenticated(false);
          setLoading(false);
          return;
        }
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not load the dashboard.");
        setData(result as AdminData);
        setAuthenticated(true);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Could not load the dashboard.");
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => { active = false; };
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", email: formData.get("email"), password: formData.get("password") }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not sign in.");
      setAuthenticated(true);
      await loadData();
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Could not sign in.");
    } finally { setSaving(false); }
  }

  async function logout() {
    await fetch("/api/admin", { method: "DELETE" });
    setAuthenticated(false);
    setData(emptyData);
  }

  async function updateLead(id: string, status: string) {
    try {
      const response = await fetch("/api/admin", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "lead-status", id, status }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update enquiry.");
      setData((current) => ({ ...current, enquiries: current.enquiries.map((item) => item.id === id ? result as Enquiry : item) }));
    } catch (updateError) { setError(updateError instanceof Error ? updateError.message : "Could not update enquiry."); }
  }

  async function saveContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor || tab === "enquiries") return;
    setSaving(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const values: Record<string, string | boolean> = {};
    for (const [key, value] of form.entries()) values[key] = value.toString();
    values.published = form.get("published") === "on";
    if (tab === "notices") values.isPinned = form.get("isPinned") === "on";
    try {
      const response = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: `save-${tab === "gallery" ? "gallery" : tab === "faqs" ? "faq" : "notice"}`, id: editor.id, data: values }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save this item.");
      const collection = tab;
      setData((current) => ({
        ...current,
        [collection]: editor.id
          ? (current[collection] as RecordItem[]).map((item) => item.id === editor.id ? result as RecordItem : item)
          : [result as RecordItem, ...current[collection] as RecordItem[]],
      }));
      setEditor(null);
    } catch (saveError) { setError(saveError instanceof Error ? saveError.message : "Could not save this item."); }
    finally { setSaving(false); }
  }

  async function deleteContent(type: Exclude<Tab, "enquiries">, id: string) {
    if (!window.confirm("Delete this item? This cannot be undone.")) return;
    const apiType = type === "faqs" ? "faq" : type === "gallery" ? "gallery" : "notice";
    try {
      const response = await fetch("/api/admin", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "delete", type: apiType, id }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not delete this item.");
      setData((current) => ({ ...current, [type]: (current[type] as RecordItem[]).filter((item) => item.id !== id) }));
    } catch (deleteError) { setError(deleteError instanceof Error ? deleteError.message : "Could not delete this item."); }
  }

  const enquiries = useMemo(() => data.enquiries.filter((item) => {
    const statusMatch = filter === "All" || item.status === filter.toUpperCase();
    const searchMatch = `${item.studentName} ${item.parentName} ${item.phone} ${item.targetClass} ${item.source}`.toLowerCase().includes(search.toLowerCase());
    return statusMatch && searchMatch;
  }), [data.enquiries, filter, search]);

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-canvas text-sm font-bold text-slate-500">Loading secure dashboard…</div>;
  if (!authenticated) return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top_right,_#fff4d6,_transparent_45%),#f8fafc] p-4">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-7 shadow-soft sm:p-9">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-navy"><ArrowLeft size={15} /> Back to school website</Link>
        <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-amber"><GraduationCap size={27} /></div>
        <p className="eyebrow mt-6">Administrator access</p><h1 className="heading-display mt-2 text-3xl font-extrabold">Welcome back.</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">Sign in to manage enquiries and keep school information up to date.</p>
        <form onSubmit={login} className="mt-7 space-y-4">
          <label className="block text-xs font-bold text-slate-700">Email address<input required type="email" name="email" autoComplete="username" className="field mt-2 text-sm font-normal" placeholder="admin@amayrapublicschool.example" /></label>
          <label className="block text-xs font-bold text-slate-700">Password<input required type="password" name="password" autoComplete="current-password" className="field mt-2 text-sm font-normal" placeholder="Your password" /></label>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <button disabled={saving} className="w-full rounded-full bg-navy px-5 py-4 text-sm font-extrabold text-white transition hover:bg-[#173c68] disabled:opacity-60">{saving ? "Signing in…" : "Sign in to dashboard"}</button>
        </form>
        <p className="mt-5 text-center text-[10px] text-slate-400">Secure access for authorised school staff only.</p>
      </div>
    </main>
  );

  const currentList = tab === "notices" ? data.notices : tab === "gallery" ? data.gallery : data.faqs;
  const tabIcons = { enquiries: Users, notices: FileText, gallery: FileImage, faqs: MessageSquare };

  return (
    <main className="min-h-screen bg-canvas">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-navy p-5 text-white lg:flex">
        <Link href="/" className="flex flex-col items-start gap-3 px-2 py-3"><span className="rounded-lg bg-white px-2 py-1"><Image src="/school-logo.jpeg" alt="Amayra Public School" width={170} height={57} className="h-10 w-auto object-contain" /></span><small className="text-[9px] font-bold tracking-wider text-white/50">ADMIN PORTAL</small></Link>
        <p className="mb-3 mt-10 px-3 text-[9px] font-extrabold uppercase tracking-[.18em] text-white/35">Workspace</p>
        <div className="grid gap-1">{(Object.keys(tabLabels) as Tab[]).map((item) => { const Icon = tabIcons[item]; return <button key={item} onClick={() => { setTab(item); setFilter("All"); }} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${tab === item ? "bg-white/10 text-white" : "text-white/55 hover:bg-white/5 hover:text-white"}`}><Icon size={17} />{tabLabels[item]}{item === "enquiries" && <span className="ml-auto rounded-full bg-amber px-2 py-0.5 text-[10px] font-black text-navy">{data.enquiries.filter((entry) => entry.status === "NEW").length}</span>}</button>; })}</div>
        <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber/15 text-amber"><CircleUserRound size={19} /></div><p className="mt-3 text-xs font-bold">School administrator</p><p className="mt-1 text-[10px] text-white/45">Manage your school website</p><button onClick={logout} className="mt-4 flex items-center gap-2 text-[10px] font-bold text-white/60 hover:text-white"><LogOut size={14} /> Sign out</button></div>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-[70px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3"><Link href="/" className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-amber lg:hidden">A</Link><div><p className="font-display text-sm font-extrabold text-navy">{tabLabels[tab]}</p><p className="text-[10px] text-slate-400">Amayra Public School</p></div></div>
          <div className="flex items-center gap-3"><span className="hidden text-xs font-semibold text-slate-500 sm:block">Administrator</span><button onClick={logout} aria-label="Sign out" className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:text-red-600"><LogOut size={17} /></button></div>
        </header>
        <div className="border-b border-slate-200 bg-white px-4 lg:hidden"><div className="flex gap-2 overflow-x-auto py-2">{(Object.keys(tabLabels) as Tab[]).map((item) => <button key={item} onClick={() => setTab(item)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold ${tab === item ? "bg-navy text-white" : "bg-slate-100 text-slate-600"}`}>{tabLabels[item]}</button>)}</div></div>
        <section className="p-4 sm:p-8">
          {error && <div role="alert" className="mb-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}<button onClick={() => setError("")} aria-label="Dismiss error"><X size={16} /></button></div>}
          <div className="mb-7 grid gap-3 sm:grid-cols-3">
            {[["Total enquiries", data.enquiries.length, Users], ["New enquiries", data.enquiries.filter((item) => item.status === "NEW").length, BarChart3], ["Published notices", data.notices.filter((item) => item.published).length, FileText]].map(([label, count, Icon]) => {
              const Component = Icon as typeof Users;
              return <div key={label as string} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4"><div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{label as string}</p><p className="mt-1 font-display text-2xl font-extrabold text-navy">{count as number}</p></div><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber/15 text-amber-700"><Component size={19} /></div></div>;
            })}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:px-6">
              <div><h2 className="font-display text-lg font-extrabold text-navy">{tabLabels[tab]}</h2><p className="mt-1 text-xs text-slate-400">{tab === "enquiries" ? `${enquiries.length} parent enquiries` : `${currentList.length} items`}</p></div>
              <div className="flex flex-wrap gap-2">
                {tab === "enquiries" ? <><label className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} className="h-10 w-full rounded-xl border border-slate-200 pl-9 pr-3 text-xs outline-none focus:border-amber sm:w-48" placeholder="Search leads…" /></label><select value={filter} onChange={(event) => setFilter(event.target.value)} className="h-10 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-600"><option>All</option><option>New</option><option>Contacted</option><option>Admitted</option></select></> : <button onClick={() => setEditor({ values: { published: true } })} className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-xs font-extrabold text-white"><Plus size={15} /> Add {tab === "faqs" ? "FAQ" : tab === "gallery" ? "photo" : "notice"}</button>}
              </div>
            </div>
            {tab === "enquiries" ? (
              <div className="divide-y divide-slate-100">
                {!enquiries.length && <p className="p-8 text-center text-sm text-slate-400">No enquiries match this view yet.</p>}
                {enquiries.map((lead) => <article key={lead.id} className="grid gap-4 p-4 sm:grid-cols-[1.1fr_1fr_1fr_auto] sm:items-center sm:px-6">
                  <div><div className="flex items-center gap-2"><p className="text-sm font-extrabold text-navy">{lead.studentName}</p><span className={`rounded-full px-2 py-1 text-[9px] font-extrabold ${lead.status === "ADMITTED" ? "bg-emerald-50 text-emerald-700" : lead.status === "CONTACTED" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}`}>{lead.status}</span></div><p className="mt-1 text-xs text-slate-500">{lead.targetClass} · {lead.parentName}</p><p className="mt-1 text-[10px] text-slate-400">{formatDate(lead.createdAt)} · {lead.source === "AI_CHATBOT" ? "AI assistant" : "Website form"}</p></div>
                  <div><a href={`tel:${lead.phone}`} className="text-xs font-bold text-navy hover:underline">{lead.phone}</a><p className="mt-1 line-clamp-1 text-[10px] text-slate-400">{lead.address}</p></div>
                  <p className="line-clamp-2 text-xs leading-5 text-slate-500">{lead.question || "No additional question"}</p>
                  <select value={lead.status} onChange={(event) => void updateLead(lead.id, event.target.value)} aria-label={`Update status for ${lead.studentName}`} className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-[10px] font-bold text-slate-600"><option value="NEW">New</option><option value="CONTACTED">Contacted</option><option value="ADMITTED">Admitted</option></select>
                </article>)}
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {!currentList.length && <p className="p-8 text-center text-sm text-slate-400">Nothing here yet — add your first {tab === "faqs" ? "FAQ" : tab === "gallery" ? "photo" : "notice"}.</p>}
                {(currentList as RecordItem[]).map((item) => {
                  const heading = "title" in item ? item.title : item.question;
                  const detail = "description" in item ? item.description : "answer" in item ? item.answer : item.category;
                  return <article key={item.id} className="flex items-start gap-4 p-4 sm:px-6">
                    {"imageUrl" in item && item.imageUrl && "altText" in item && <img src={item.imageUrl} alt={item.altText} className="h-14 w-20 rounded-lg object-cover" />}
                    <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><p className="text-sm font-extrabold text-navy">{heading}</p><span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-bold text-slate-500">{item.category}</span>{"published" in item && !item.published && <span className="rounded-full bg-rose-50 px-2 py-1 text-[9px] font-bold text-rose-700">Draft</span>}</div><p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{detail}</p></div>
                    <div className="flex gap-1"><button onClick={() => setEditor({ id: item.id, values: { ...item } as unknown as Record<string, string | boolean> })} aria-label={`Edit ${heading}`} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-navy"><Pencil size={15} /></button><button onClick={() => void deleteContent(tab as Exclude<Tab, "enquiries">, item.id)} aria-label={`Delete ${heading}`} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button></div>
                  </article>;
                })}
              </div>
            )}
          </div>
          <p className="mt-5 text-center text-[10px] text-slate-400">Keep parent information private. Only share enquiry details with authorised staff.</p>
        </section>
      </div>

      {editor && tab !== "enquiries" && <div role="dialog" aria-modal="true" aria-label={`Edit ${tab}`} className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4" onClick={() => setEditor(null)}>
        <form onSubmit={saveContent} onClick={(event) => event.stopPropagation()} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
          <div className="flex items-start justify-between"><div><p className="eyebrow">{editor.id ? "Edit item" : "New item"}</p><h2 className="heading-display mt-1 text-2xl font-extrabold">{tabLabels[tab].slice(0, -1)}</h2></div><button type="button" onClick={() => setEditor(null)} aria-label="Close form" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18} /></button></div>
          <div className="mt-6 grid gap-4">{fieldsByTab[tab as Exclude<Tab, "enquiries">].map(({ name, label, type, required }) => <label key={name} className="text-xs font-bold text-slate-700">{label}{type === "textarea" ? <textarea required={required !== false} name={name} defaultValue={String(editor.values[name] || "")} rows={4} className="field mt-2 resize-y text-sm font-normal" /> : <input required={required !== false} name={name} type={name === "imageUrl" ? "url" : "text"} defaultValue={String(editor.values[name] || "")} className="field mt-2 text-sm font-normal" />}</label>)}
            {tab === "notices" && <label className="flex items-center gap-3 text-xs font-bold text-slate-700"><input name="isPinned" type="checkbox" defaultChecked={Boolean(editor.values.isPinned)} className="h-4 w-4 accent-amber-500" /> Pin this notice</label>}
            <label className="flex items-center gap-3 text-xs font-bold text-slate-700"><input name="published" type="checkbox" defaultChecked={editor.values.published !== false} className="h-4 w-4 accent-amber-500" /> Publish this item</label>
          </div>
          <div className="mt-7 flex justify-end gap-3"><button type="button" onClick={() => setEditor(null)} className="rounded-full border border-slate-200 px-5 py-3 text-xs font-bold text-slate-600">Cancel</button><button disabled={saving} className="rounded-full bg-navy px-6 py-3 text-xs font-extrabold text-white disabled:opacity-50">{saving ? "Saving…" : "Save changes"}</button></div>
        </form>
      </div>}
    </main>
  );
}
