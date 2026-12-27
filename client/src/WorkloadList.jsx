import { useEffect, useState } from "react";

const KEY = "workload-lines";
const money = (n) =>
  "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export default function WorkloadList({ form, result }) {
  const [items, setItems] = useState(load);
  const [link, setLink] = useState("");

  async function shareAll() {
    setLink("Creating link...");
    const lines = items.map(({ form: f }) => ({
      ...f,
      requests: Number(f.requests),
      inputTokens: Number(f.inputTokens),
      outputTokens: Number(f.outputTokens),
      repeatedShare: Number(f.repeatedShare) / 100,
      batchShare: Number(f.batchShare) / 100,
    }));
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      if (!res.ok) throw new Error();
      const { id } = await res.json();
      setLink(`${window.location.origin}/r/${id}`);
    } catch {
      setLink("Could not create the link. Try again.");
    }
  }
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      // Storage can be blocked; the list still works
    }
  }, [items]);

  const total = (key) => items.reduce((sum, item) => sum + item.result[key], 0);
  const current = total("current");
  const optimised = total("optimised");

  return (
    <div className="mt-4 rounded-xl bg-white p-5">
      <h2 className="text-lg font-bold">All workload lines</h2>
      {result && (
        <button
          type="button"
          onClick={() =>
            setItems([...items, { id: crypto.randomUUID(), form, result }])
          }
          className="mt-2 rounded-md border border-emerald-800 px-4 py-2 font-semibold"
        >
          Add this line
        </button>
      )}
      <ul className="mt-3 divide-y divide-slate-200">
        {items.map((item) => (
          <li key={item.id} className="py-3">
            <p className="break-words font-semibold">
              {item.form.model} → {item.result.model}
            </p>
            <p className="text-sm">
              {item.form.task}: {money(item.result.current)} now, saves{" "}
              {money(item.result.current - item.result.optimised)} per month
            </p>
            <p className="text-sm text-slate-700">{item.result.reason}</p>
            <button
              type="button"
              onClick={() => setItems(items.filter((i) => i.id !== item.id))}
              className="text-sm underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      {items.length > 0 && (
        <p className="mt-3 font-bold">
          Total: {money(current)} now, {money(optimised)} optimised,{" "}
          {money((current - optimised) * 12)} saved per year
        </p>
      )}
      {items.length > 0 && (
        <button
          type="button"
          onClick={shareAll}
          className="mt-3 w-full rounded-md border border-emerald-800 py-3 font-semibold"
        >
          Share all lines
        </button>
      )}
      <p className="mt-2 break-all" aria-live="polite">
        {link}
      </p>
    </div>
  );
}
