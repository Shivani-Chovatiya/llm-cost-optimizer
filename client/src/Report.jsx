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
      {report && (
        <>
          <p className="mb-4">
            {report.line.model}, {report.line.requests.toLocaleString("en-US")}{" "}
            requests per month
          </p>
          <Results result={report.result} currentModel={report.line.model} />
        </>
      )}
      <a href="/" className="mt-6 block underline">
        Check your own workload
      </a>
    </main>
  );
}
