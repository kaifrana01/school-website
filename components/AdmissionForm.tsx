"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const classes = ["Nursery", "LKG", "UKG", ...Array.from({ length: 8 }, (_, index) => `Class ${index + 1}`)];

export default function AdmissionForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setError("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't send your enquiry.");
      setState("success");
      form.reset();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong. Please try again.");
      setState("error");
    }
  }

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      {state === "success" ? (
        <div className="flex min-h-[410px] flex-col items-center justify-center text-center">
          <CheckCircle2 size={54} className="text-emerald-500" />
          <h3 className="heading-display mt-5 text-2xl font-extrabold">Enquiry received</h3>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">Thank you for reaching out. Our admissions team will contact you soon.</p>
          <button onClick={() => setState("idle")} className="mt-6 font-bold text-navy underline underline-offset-4">Send another enquiry</button>
        </div>
      ) : (
        <>
          <p className="eyebrow">Take the first step</p>
          <h3 className="heading-display mt-2 text-2xl font-extrabold">Start your admission enquiry</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">Tell us a little about your family and we’ll help you with the next steps.</p>
          <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-bold text-slate-700">Student name<input required minLength={2} maxLength={100} name="studentName" className="field mt-2 text-sm font-normal" placeholder="Child’s full name" /></label>
            <label className="text-xs font-bold text-slate-700">Parent / guardian name<input required minLength={2} maxLength={100} name="parentName" className="field mt-2 text-sm font-normal" placeholder="Your full name" /></label>
            <label className="text-xs font-bold text-slate-700">Mobile number<input required name="mobile" type="tel" pattern="[+]?[0-9 ()-]{8,20}" className="field mt-2 text-sm font-normal" placeholder="+91 98765 43210" /></label>
            <label className="text-xs font-bold text-slate-700">Class applying for<select required name="classApplied" defaultValue="" className="field mt-2 text-sm font-normal"><option value="" disabled>Select a class</option>{classes.map((grade) => <option key={grade}>{grade}</option>)}</select></label>
            <label className="text-xs font-bold text-slate-700 sm:col-span-2">Address<input required minLength={5} maxLength={300} name="address" className="field mt-2 text-sm font-normal" placeholder="Area, town or city" /></label>
            <label className="text-xs font-bold text-slate-700 sm:col-span-2">How can we help?<textarea maxLength={1000} name="question" rows={3} className="field mt-2 resize-y text-sm font-normal" placeholder="Ask us about admissions, transport, or anything else…" /></label>
            <label aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">Leave this field empty<input tabIndex={-1} autoComplete="off" name="website" /></label>
            <div className="sm:col-span-2">
              {error && <p role="alert" className="mb-3 text-sm font-medium text-red-600">{error}</p>}
              <button disabled={state === "sending"} type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#173c68] disabled:opacity-60 sm:w-auto">
                {state === "sending" ? "Sending enquiry…" : "Send enquiry"} <ArrowRight size={16} />
              </button>
              <p className="mt-3 text-xs text-slate-400">Your details are only used by our admissions team to respond to you.</p>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
