// import { useEffect, useState } from "react";

// const KEY = "workload";
// const DEFAULTS = {
//   model: "gpt-6.3-astra",
//   requests: 40000,
//   inputTokens: 4000,
//   outputTokens: 300,
//   repeatedShare: 50,
//   batchShare: 0,
//   task: "chat",
//   quality: "good",
// };
// const NUMBERS = [
//   ["requests", "Requests per month"],
//   ["inputTokens", "Average input tokens per request"],
//   ["outputTokens", "Average output tokens per request"],
//   ["repeatedShare", "Repeated part of the input (%)", 100],
//   ["batchShare", "Requests that can wait 24 hours (%)", 100],
// ];
// const SELECTS = [
//   [
//     "model",
//     "Current model",
//     [
//       ["gpt-6.3-astra", "GPT-6.3 Astra"],
//       ["gpt-6.2-sol", "GPT-6.2 Sol"],
//       ["gpt-6-luna", "GPT-6 Luna"],
//     ],
//   ],
//   [
//     "task",
//     "Task",
//     [
//       ["chat", "Chat"],
//       ["classification", "Classification or extraction"],
//       ["summarisation", "Summarisation"],
//       ["code", "Code generation"],
//       ["rag", "RAG or Q&A"],
//       ["agentic", "Agentic or multi-step"],
//     ],
//   ],
//   [
//     "quality",
//     "Quality needed",
//     [
//       ["frontier", "Must stay frontier"],
//       ["good", "Good enough is fine"],
//       ["cheapest", "Cheapest that works"],
//     ],
//   ],
// ];
// const money = (n) =>
//   "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
// const field = "mt-1 w-full rounded border border-slate-400 bg-white p-2";

// function loadForm() {
//   try {
//     return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) };
//   } catch {
//     return DEFAULTS;
//   }
// }

// export default function App() {
//   const [form, setForm] = useState(loadForm);
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     try {
//       localStorage.setItem(KEY, JSON.stringify(form));
//     } catch {
//       // Storage can be blocked; the form still works
//     }
//   }, [form]);

//   function change(e) {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setResult(null); // old results no longer match the form
//   }

//   async function submit(e) {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     const body = { ...form };
//     for (const [name] of NUMBERS) body[name] = Number(form[name]);
//     body.repeatedShare /= 100;
//     body.batchShare /= 100;

//     try {
//       const res = await fetch("/api/recommend", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error);
//       setResult(data);
//     } catch {
//       setError(
//         "Could not calculate. Check your numbers and that the server is running.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   const saving = result ? result.current - result.optimised : 0;
//   const levers = result
//     ? [
//         ["Model downgrade", result.downgradeSaving],
//         ["Routing", result.routingSaving],
//         ["Caching", result.cachingSaving],
//         ["Batch", result.batchSaving],
//       ]
//     : [];
//   const biggest = Math.max(1, ...levers.map(([, value]) => value));

//   return (
//     <main className="mx-auto max-w-4xl p-4 text-slate-900 md:p-8">
//       <h1 className="text-3xl font-bold">Find what your LLM bill could be</h1>

//       <div className="mt-6 grid gap-8 md:grid-cols-2">
//         <form onSubmit={submit} className="space-y-4">
//           {SELECTS.map(([name, label, options]) => (
//             <label key={name} className="block">
//               {label}
//               <select
//                 name={name}
//                 value={form[name]}
//                 onChange={change}
//                 className={field}
//               >
//                 {options.map(([value, text]) => (
//                   <option key={value} value={value}>
//                     {text}
//                   </option>
//                 ))}
//               </select>
//             </label>
//           ))}
//           {NUMBERS.map(([name, label, max]) => (
//             <label key={name} className="block">
//               {label}
//               <input
//                 type="number"
//                 name={name}
//                 min="0"
//                 max={max}
//                 required
//                 value={form[name]}
//                 onChange={change}
//                 className={field}
//               />
//             </label>
//           ))}
//           <button
//             disabled={loading}
//             className="w-full rounded bg-emerald-800 p-3 font-semibold text-white disabled:opacity-60"
//           >
//             {loading ? "Calculating..." : "Calculate savings"}
//           </button>
//         </form>

//         <section aria-live="polite">
//           {error && <p className="text-red-700">{error}</p>}
//           {!result && !error && <p>Enter your workload to see your savings.</p>}
//           {result && (
//             <>
//               <p>
//                 Current monthly spend: <strong>{money(result.current)}</strong>
//               </p>
//               <p>
//                 Optimised monthly spend:{" "}
//                 <strong>{money(result.optimised)}</strong>
//               </p>
//               <p className="mt-4 text-4xl font-bold text-emerald-800">
//                 {money(saving * 12)}
//               </p>
//               <p>saved per year</p>
//               <p className="mt-4">
//                 Recommended model: <strong>{result.model}</strong>
//               </p>
//               <dl className="mt-4 space-y-3">
//                 {levers.map(([label, value]) => (
//                   <div key={label}>
//                     <div className="flex justify-between">
//                       <dt>{label}</dt>
//                       <dd>{money(value)} per month</dd>
//                     </div>
//                     <div
//                       aria-hidden="true"
//                       className="h-3 rounded bg-emerald-700"
//                       style={{
//                         width: `${(Math.max(0, value) / biggest) * 100}%`,
//                       }}
//                     />
//                   </div>
//                 ))}
//               </dl>

//               {saving > 1000 && (
//                 <div className="mt-4 rounded bg-emerald-900 p-4 text-white">
//                   <p className="text-xl font-bold">
//                     Meterline can help you save more
//                   </p>
//                   <p>Talk to us about committed capacity for this workload.</p>
//                 </div>
//               )}
//               {saving < 50 && (
//                 <p className="mt-4 border-l-4 border-slate-500 pl-3">
//                   Your setup is already efficient. There is little to save right
//                   now.
//                 </p>
//               )}
//               <p className="mt-4">
//                 With Meterline’s assumed 20% discount:{" "}
//                 {money(result.withMeterline)} per month.
//               </p>
//             </>
//           )}
//         </section>
//       </div>
//     </main>
//   );
// }
import { useEffect, useState } from "react";
import WorkloadList from "./WorkloadList";
import EmailSignup from "./EmailSignup";

const KEY = "workload";
const DEFAULTS = {
  model: "gpt-6.3-astra",
  requests: 40000,
  inputTokens: 4000,
  outputTokens: 300,
  repeatedShare: 50,
  batchShare: 0,
  task: "chat",
  quality: "good",
};
const SELECTS = [
  [
    "model",
    "Current model",
    [
      ["gpt-6.3-astra", "GPT-6.3 Astra"],
      ["gpt-6.2-sol", "GPT-6.2 Sol"],
      ["gpt-6-luna", "GPT-6 Luna"],
      ["claude-fable-5-2", "Claude Fable 5.2"],
      ["claude-sonnet-5-6", "Claude Sonnet 5.6"],
      ["claude-haiku-5-5", "Claude Haiku 5.5"],
      ["gemini-4-carbon", "Gemini 4 Carbon"],
      ["gemini-4-hydrogen", "Gemini 4 Hydrogen"],
      ["gemini-3.5-flash-lite", "Gemini 3.5 Flash Lite"],
      ["mistral-large-4", "Mistral Large 4"],
      ["mistral-5-flash", "Mistral 5 Flash"],
      ["mistral-5-nano", "Mistral 5 Nano"],
      ["deepseek-v4-pro", "DeepSeek V4 Pro"],
      ["deepseek-flash", "DeepSeek Flash"],
      ["qwen/qwen3.8-27b", "Qwen 3.8 27B"],
      ["openai/gpt-oss-120b", "GPT-OSS 120B"],
      ["openai/gpt-oss-20b", "GPT-OSS 20B"],
    ],
  ],
  [
    "task",
    "Task",
    [
      ["chat", "Chat"],
      ["classification", "Classification or extraction"],
      ["summarisation", "Summarisation"],
      ["code", "Code generation"],
      ["rag", "RAG or Q&A"],
      ["agentic", "Agentic or multi-step"],
    ],
  ],
  [
    "quality",
    "Quality needed",
    [
      ["frontier", "Must stay frontier"],
      ["good", "Good enough is fine"],
      ["cheapest", "Cheapest that works"],
    ],
  ],
];
const NUMBERS = [
  ["requests", "Requests per month"],
  ["inputTokens", "Input tokens per request"],
  ["outputTokens", "Output tokens per request"],
  ["repeatedShare", "Repeated input (%)", 100],
  ["batchShare", "Can wait 24 hours (%)", 100],
];

const money = (n) =>
  "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
const field =
  "mt-1 w-full rounded-md border border-slate-400 bg-white px-3 py-2 text-base focus:outline-2 focus:outline-emerald-700";

function loadForm() {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return DEFAULTS;
  }
}

function Bar({ label, value, max, color }) {
  return (
    <div>
      <div className="flex justify-between gap-4 text-sm">
        <span>{label}</span>
        <span className="font-semibold tabular-nums">{money(value)}</span>
      </div>
      <div aria-hidden="true" className="mt-1 h-2 rounded-full bg-slate-200">
        <div
          className={`h-2 rounded-full ${color}`}
          style={{ width: `${(Math.max(0, value) / (max || 1)) * 100}%` }}
        />
      </div>
    </div>
  );
}

export function Results({ result, currentModel }) {
  const saving = result.current - result.optimised;
  const levers = [
    ["1. Model downgrade", result.downgradeSaving],
    ["2. Routing", result.routingSaving],
    ["3. Caching", result.cachingSaving],
    ["4. Batch", result.batchSaving],
  ];
  const biggest = Math.max(...levers.map(([, value]) => value));

  return (
    <div className="space-y-5">
      <div className="rounded-xl bg-emerald-900 p-6 text-white">
        <p>You could save</p>
        <p className="text-3xl font-bold tabular-nums break-words sm:text-5xl">
          {money(saving * 12)}
        </p>
        <p>per year, or {money(saving)} per month</p>
      </div>

      <div className="space-y-3 rounded-xl bg-white p-5">
        <h2 className="text-lg font-bold">Monthly spend</h2>
        <Bar
          label="Today"
          value={result.current}
          max={result.current}
          color="bg-slate-600"
        />
        <Bar
          label="Optimised"
          value={result.optimised}
          max={result.current}
          color="bg-emerald-700"
        />
      </div>

      <div className="rounded-xl bg-white p-5">
        <h2 className="text-lg font-bold">Recommended model: {result.model}</h2>
        <p className="mt-1 text-slate-700">
          {result.model === currentModel
            ? "Your current model is already the cheapest choice that meets your quality need."
            : "This is the cheapest model that meets the quality tier for your task."}
        </p>
      </div>

      <div className="space-y-3 rounded-xl bg-white p-5">
        <div className="rounded-xl bg-white p-5">
          <h2 className="text-lg font-bold">Top options for this workload</h2>
          <p className="text-sm text-slate-700">
            With caching and batch, before routing.
          </p>
          <ul className="mt-3 divide-y divide-slate-200">
            {result.options?.map((o) => (
              <li key={o.model} className="py-3">
                <div className="flex flex-wrap justify-between gap-2 font-semibold">
                  <span>{o.model}</span>
                  <span>{money(o.monthly)} per month</span>
                </div>
                <p className="text-sm text-slate-700">
                  {o.tier} tier, ${o.input} input and ${o.output} output per 1M
                  tokens.
                </p>
              </li>
            ))}
          </ul>
        </div>
        <h2 className="text-lg font-bold">Where the savings come from</h2>
        {levers.map(([label, value]) => (
          <Bar
            key={label}
            label={label}
            value={value}
            max={biggest}
            color="bg-emerald-700"
          />
        ))}
      </div>

      {saving > 1000 && (
        <div className="rounded-xl bg-slate-900 p-5 text-white">
          <h2 className="text-xl font-bold">
            Meterline can help you save more
          </h2>
          <p>
            With an assumed 20% discount, you would pay{" "}
            {money(result.withMeterline)} per month.
          </p>
          <EmailSignup interest="call" button="Request a call" />
        </div>
      )}
      {saving < 50 && (
        <div className="rounded-xl border border-slate-400 p-4">
          <p>
            Your setup is already efficient. There is little to save right now.
          </p>
          <EmailSignup
            interest="price-drop"
            button="Tell me when prices drop"
          />
        </div>
      )}
    </div>
  );
}

function LeadForm({ reportId }) {
  const [status, setStatus] = useState("");

  async function send(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("Saving...");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, reportId }),
      });
      setStatus(
        res.ok
          ? "Saved. Thank you."
          : "Could not save. Check your email and try again.",
      );
    } catch {
      setStatus("Could not save. Try again.");
    }
  }

  const input =
    "mt-1 w-full rounded-md border border-slate-400 bg-white px-3 py-2";

  return (
    <form onSubmit={send} className="mt-4 space-y-3 rounded-xl bg-white p-5">
      <h2 className="text-lg font-bold">Save this report</h2>
      <label className="block">
        Email
        <input
          name="email"
          type="email"
          required
          maxLength="100"
          className={input}
        />
      </label>
      <label className="block">
        Company (optional)
        <input name="company" maxLength="100" className={input} />
      </label>
      <label className="block">
        Role (optional)
        <input name="role" maxLength="100" className={input} />
      </label>
      <label className="block">
        Monthly LLM spend (optional)
        <select name="spend" className={input}>
          <option value="">Choose one</option>
          <option>Under $500</option>
          <option>$500 to $5,000</option>
          <option>Over $5,000</option>
        </select>
      </label>
      <button className="w-full rounded-md bg-emerald-800 py-3 font-semibold text-white">
        Save report
      </button>
      <p aria-live="polite">{status}</p>
    </form>
  );
}
function ShareButton({ form }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the link can still be selected by hand
    }
  }
  async function share() {
    setBusy(true);
    const body = { ...form };
    for (const [name] of NUMBERS) body[name] = Number(form[name]);
    body.repeatedShare /= 100;
    body.batchShare /= 100;
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      const { id } = await res.json();
      setMessage(`${window.location.origin}/r/${id}`);
    } catch {
      setMessage("Could not create the link. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={share}
        disabled={busy}
        className="w-full rounded-md border border-emerald-800 py-3 font-semibold disabled:opacity-60"
      >
        {busy ? "Creating link..." : "Create share link"}
      </button>
      {/* <p className="mt-2 break-all" aria-live="polite">
        {message}
      </p> */}
      <div className="mt-2 flex items-center gap-2" aria-live="polite">
        <p className="min-w-0 break-all">{message}</p>
        {message.startsWith("http") && (
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Link copied" : "Copy link"}
            title="Copy link"
            className="shrink-0 rounded-md border border-slate-400 bg-white p-2 hover:bg-slate-100"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {copied ? (
                <path d="M5 13l4 4L19 7" />
              ) : (
                <>
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V6a2 2 0 0 1 2-2h9" />
                </>
              )}
            </svg>
          </button>
        )}
      </div>
      {message.startsWith("http") && (
        <LeadForm reportId={message.split("/r/")[1]} />
      )}
    </div>
  );
}
function IntakeBox({ onFill }) {
  const [text, setText] = useState("");
  const [lines, setLines] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function applyLine(line) {
    onFill(line);
    setMessage(
      "Form filled. Check the values marked “AI guess”, then calculate.",
    );
  }

  async function read(e) {
    e.preventDefault();
    setBusy(true);
    setLines([]);
    setMessage("Reading...");
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setLines(data.lines);
      applyLine(data.lines[0]);
    } catch {
      setMessage("AI is unavailable. Please fill in the form yourself.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={read}
      className="space-y-3 rounded-xl bg-white p-5 md:col-span-2"
    >
      <label className="block font-bold">
        Describe your workload in your own words
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          maxLength="1000"
          rows="3"
          className={field}
          placeholder="Support bot on GPT-4, 40k chats a month, long system prompt"
        />
      </label>
      <button
        disabled={busy}
        className="rounded-md bg-slate-900 px-4 py-2 font-semibold text-white disabled:opacity-60"
      >
        Fill the form
      </button>
      <p aria-live="polite">{message}</p>
      {lines.length > 1 &&
        lines.map((line, i) => (
          <button
            key={i}
            type="button"
            onClick={() => applyLine(line)}
            className="mr-2 rounded-md border border-slate-400 px-3 py-1"
          >
            Use workload {i + 1}: {line.task}
          </button>
        ))}
    </form>
  );
}
export default function App() {
  const [form, setForm] = useState(loadForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [inferred, setInferred] = useState([]);

  function fill({ inferred: guesses, ...line }) {
    setForm({
      ...line,
      repeatedShare: line.repeatedShare * 100,
      batchShare: line.batchShare * 100,
    });
    setInferred(guesses);
    setResult(null);
    setError("");
  }

  const mark = (name) =>
    inferred.includes(name) && (
      <span className="ml-1 rounded bg-amber-200 px-1 text-xs">AI guess</span>
    );

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(form));
    } catch {
      // Storage can be blocked; the form still works
    }
  }, [form]);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setInferred(inferred.filter((name) => name !== e.target.name));
    setResult(null);
    setError("");
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const body = { ...form };
    for (const [name] of NUMBERS) body[name] = Number(form[name]);
    body.repeatedShare /= 100;
    body.batchShare /= 100;

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Request failed");
      setResult(await res.json());
    } catch {
      setError(
        "Could not calculate. Check your numbers and that the server is running.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 px-4 py-10 text-white">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-3xl font-bold md:text-4xl">
            Find what your LLM bill could be
          </h1>
          <p className="mt-2 text-slate-300">
            Describe your workload and see where you can spend less. No login
            needed.
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl items-start gap-6 p-4 md:grid-cols-2 md:py-8">
        <IntakeBox onFill={fill} />
        <form
          onSubmit={submit}
          className="min-w-0 space-y-4 rounded-xl bg-white p-5"
        >
          <h2 className="text-lg font-bold">Your workload</h2>
          {SELECTS.map(([name, label, options]) => (
            <label key={name} className="block text-sm font-medium">
              {/* {label} */}
              {label}
              {mark(name)}
              <select
                name={name}
                value={form[name]}
                onChange={change}
                disabled={loading}
                className={field}
              >
                {options.map(([value, text]) => (
                  <option key={value} value={value}>
                    {text}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <div className="grid gap-4 sm:grid-cols-2">
            {NUMBERS.map(([name, label, max]) => (
              <label
                key={name}
                className="flex flex-col justify-end text-sm font-medium"
              >
                {/* {label} */}
                {label}
                {mark(name)}
                <input
                  type="number"
                  name={name}
                  min="0"
                  max={max}
                  required
                  disabled={loading}
                  value={form[name]}
                  onChange={change}
                  className={field}
                />
              </label>
            ))}
          </div>
          <button
            disabled={loading}
            className="w-full rounded-md bg-emerald-800 py-3 font-semibold text-white hover:bg-emerald-900 disabled:opacity-60"
          >
            {loading ? "Calculating..." : "Calculate savings"}
          </button>
        </form>

        <section aria-live="polite" className="min-w-0">
          {error && (
            <p className="rounded-xl bg-red-100 p-4 text-red-900">{error}</p>
          )}
          {!result && !error && (
            <p className="rounded-xl border border-dashed border-slate-400 p-8 text-center">
              Fill in your workload and select Calculate savings.
            </p>
          )}
          {result && <Results result={result} currentModel={form.model} />}
          {result && <ShareButton key={JSON.stringify(form)} form={form} />}
          {result && <WorkloadList form={form} result={result} />}
        </section>
      </main>
    </div>
  );
}
