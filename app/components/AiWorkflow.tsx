import { AI_EXAMPLE, AI_REVIEW, AI_TOOLS, AI_WORKFLOW } from "@/data/ai";
import { SHOW_TODOS, isTodo } from "@/lib/todo";
import Tag from "./Tag";

const EXAMPLE_ROWS = [
  { key: "problem", label: "Problem" },
  { key: "produced", label: "What the AI produced" },
  { key: "fixed", label: "What I fixed" },
  { key: "result", label: "Result" },
] as const;

// "How I build with AI": workflow, how each change is checked, and one real before-and-after.
// Used on the home page and the About page.
export default function AiWorkflow() {
  const ex = AI_EXAMPLE as Record<string, string>;
  const exampleReady = EXAMPLE_ROWS.every((r) => !isTodo(ex[r.key]));
  const showExample = exampleReady || SHOW_TODOS;

  return (
    <section className="wrap section" aria-labelledby="ai-heading">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="t-small text-quiet">How I build with AI</p>
          <h2 id="ai-heading" className="t-display mt-3 max-w-[13ch]">
            AI drafts it. I check <span className="t-italic">every line.</span>
          </h2>
          <p className="t-body mt-5 max-w-[42ch]">{AI_WORKFLOW}</p>

          <p className="t-small mt-6 text-quiet">Tools I use</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {AI_TOOLS.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="t-small text-quiet">How I review it</h3>
          <ol className="mt-3">
            {AI_REVIEW.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[32px_1fr] gap-3 border-t border-line py-4 lg:grid-cols-[48px_1fr]"
              >
                <span className="t-small pt-1 text-quiet">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="t-title">{step.title}</p>
                  <p className="t-body mt-1 max-w-[46ch] text-quiet">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {showExample && (
        <article className="mt-10 rounded-[20px] bg-paper p-5 md:p-7 lg:mt-14 lg:p-10">
          <p className="t-small text-quiet">
            Before &amp; after ·{" "}
            {ex.href && !isTodo(ex.href) ? (
              <a
                href={ex.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                {ex.project}
              </a>
            ) : (
              ex.project || "TODO: project name"
            )}
          </p>
          <dl className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {EXAMPLE_ROWS.map((r, i) => (
              <div key={r.key} className="border-t border-line pt-4">
                <dt className="t-small text-quiet">
                  {String(i + 1).padStart(2, "0")} · {r.label}
                </dt>
                <dd className="t-body mt-2">{isTodo(ex[r.key]) ? `TODO: ${r.label.toLowerCase()}` : ex[r.key]}</dd>
              </div>
            ))}
          </dl>
        </article>
      )}
    </section>
  );
}
