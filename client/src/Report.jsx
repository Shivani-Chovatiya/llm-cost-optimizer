import { useEffect, useState } from "react";
import { Results } from "./App.jsx";

export default function Report({ id }) {
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/reports/${id}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setReport)
      .catch(() => setError("Could not load this report."));
  }, [id]);

  return (
    <main className="mx-auto max-w-xl p-4">
      <h1 className="mb-4 text-2xl font-bold">LLM savings report</h1>
      {error && <p>{error}</p>}
      {!report && !error && <p>Loading...</p>}
      {report && !report.result.items && (
        <>
          <p className="mb-4">
            {report.line.model}, {report.line.requests.toLocaleString("en-US")}{" "}
            requests per month
          </p>
          <Results result={report.result} currentModel={report.line.model} />
        </>
      )}
      {report?.result.items && (
        <>
          <p className="text-3xl font-bold">
            $
            {Math.round(
              (report.result.current - report.result.optimised) * 12,
            ).toLocaleString("en-US")}{" "}
            saved per year
          </p>
          <ul className="mt-4 divide-y divide-slate-300">
            {report.result.items.map(({ line, result }, i) => (
              <li key={i} className="py-3">
                <p className="break-words font-semibold">
                  {line.model} → {result.model}
                </p>
                <p>
                  {line.task}, {line.requests.toLocaleString("en-US")} requests:
                  ${result.current.toFixed(2)} now, $
                  {result.optimised.toFixed(2)} optimised per month
                </p>
                <p className="text-sm">{result.reason}</p>
              </li>
            ))}
          </ul>
        </>
      )}
      <a href="/" className="mt-6 block underline">
        Check your own workload
      </a>
    </main>
  );
}
