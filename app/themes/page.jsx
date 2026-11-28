import UseThemeButton from "@/components/UseThemeButton";
import { palettes } from "@/lib/themes";

export const metadata = {
  title: "Themes",
  description: "Compare every colour theme of the Cybersecurity Threats Guide side by side and pick the one you like.",
};

const swatchOrder = [["bg", "Page"], ["surface", "Card"], ["line", "Line"], ["ink", "Text"], ["muted", "Muted"], ["cyan", "Accent"], ["green", "Green"], ["amber", "Amber"], ["red", "Red"]];

export default function ThemesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-bold tracking-tight text-strong">Themes</h1>
      <p className="mb-12 mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        Each panel below is drawn in its own theme. Press the button on a panel to switch the whole site to it; your choice is remembered in this browser.
      </p>
      <ul className="grid gap-8 lg:grid-cols-2">
        {Object.entries(palettes).map(([id, palette]) => (
          <li key={id}>
            <section data-theme={id} aria-labelledby={`theme-${id}`} className="h-full rounded-2xl border border-line bg-bg p-6 text-ink">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h2 id={`theme-${id}`} className="text-2xl font-bold text-strong">{palette.name}</h2>
                  <span className="rounded-full border border-line px-2.5 py-0.5 text-xs uppercase tracking-wider text-muted">{palette.mode}</span>
                </div>
                <UseThemeButton id={id} name={palette.name} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{palette.description}</p>

              <div className="mt-6 rounded-xl border border-line bg-surface p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">Web Application Security</p>
                <h3 className="mt-2 text-xl font-bold text-strong">SQL Injection</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  SQL injection happens when an application builds a database query by pasting user input into SQL text. See the{" "}
                  <span className="text-cyan underline underline-offset-2">prevention checklist</span> and the <code className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-green">parameterized_queries.py</code> example.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-cyan px-3.5 py-2 text-sm font-bold text-on-accent">Start learning</span>
                  <span className="rounded-lg border border-line bg-surface-2 px-3.5 py-2 text-sm font-bold text-strong">Search the guide</span>
                  <span className="rounded-full border border-green/40 bg-green/10 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-green">Reviewed</span>
                  <span className="rounded-full border border-amber/40 bg-amber/10 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-amber">Draft</span>
                </div>
                <pre className="mt-4 overflow-x-auto rounded-lg border border-line p-3.5 font-mono text-[0.78rem] leading-6" style={{ background: "var(--code-bg)" }}>
                  <code className="hljs">
                    <span className="hljs-comment"># Safe: the value travels separately</span>{"\n"}
                    <span className="hljs-keyword">def</span> <span className="hljs-title">find_user</span>(cursor, email):{"\n"}
                    {"    "}cursor.execute(<span className="hljs-string">&quot;SELECT * FROM users WHERE email = ?&quot;</span>, (email,)){"\n"}
                    {"    "}<span className="hljs-keyword">return</span> cursor.fetchone(){"\n"}
                  </code>
                </pre>
              </div>

              <ul className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5" aria-label={`${palette.name} colours`}>
                {swatchOrder.map(([token, label]) => (
                  <li key={token} className="overflow-hidden rounded-lg border border-line">
                    <span className="block h-9" style={{ background: palette.vars[token] }} />
                    <span className="block bg-surface px-2 py-1.5 text-[0.68rem] leading-tight text-muted">{label}<br /><span className="font-mono text-ink">{palette.vars[token]}</span></span>
                  </li>
                ))}
              </ul>
            </section>
          </li>
        ))}
      </ul>
    </div>
  );
}
