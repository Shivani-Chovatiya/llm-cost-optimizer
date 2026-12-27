import { useState } from "react";

export default function EmailSignup({ interest, button }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  async function send(e) {
    e.preventDefault();
    setStatus("Saving...");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, interest }),
      });
      setStatus(
        res.ok
          ? "Thank you. Your request is saved."
          : "Could not save. Try again.",
      );
    } catch {
      setStatus("Could not save. Try again.");
    }
  }

  return (
    <form onSubmit={send} className="mt-3 space-y-2">
      <label className="block text-sm font-medium">
        Email
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-md border border-slate-400 bg-white px-3 py-2 text-slate-900"
        />
      </label>
      <button className="rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white">
        {button}
      </button>
      <p aria-live="polite">{status}</p>
    </form>
  );
}
