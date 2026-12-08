import Link from "next/link";
import { Breadcrumb, Page } from "@/components/PageHeader";
import { repoUrl } from "@/lib/content";
import { card } from "@/lib/ui";

export const metadata = {
  title: "Rules of use and disclaimer",
  description: "Rules to follow before you run any script from this guide, plus the disclaimer, license and privacy notes.",
  alternates: { canonical: "/rules/" },
};

const rules = [
  {
    title: "Test only what you own or are allowed to test",
    text: "Get written permission from the system owner that names the targets, the tests allowed and the dates. Verbal approval and \"it is only a test\" are not permission.",
  },
  {
    title: "Work in an isolated lab",
    text: "Use a virtual machine or a spare computer on a network that cannot reach real systems. Take a snapshot before you start so you can roll back.",
  },
  {
    title: "Read a script before you run it",
    text: "Check what it reads, writes, deletes and sends over the network. Run it with the fewest privileges that work. Scripts marked \"may need admin rights\" can change system settings.",
  },
  {
    title: "Point scripts only at lab data",
    text: "Use folders and accounts created for the exercise. Never aim a script at your home folder, shared drives, backups or production data.",
  },
  {
    title: "Tell the people who watch your systems",
    text: "Detection and emulation tools can set off antivirus, EDR and security operations alerts. Tell your security team before you start so a test does not turn into an incident.",
  },
  {
    title: "Never turn lab tools into attack tools",
    text: "Do not use anything here against systems or people you have no permission to test. Unauthorised access is a crime in most countries, for example under the US Computer Fraud and Abuse Act and the UK Computer Misuse Act 1990. You are responsible for knowing the law where you are.",
  },
];

const disclaimer = [
  <>The material is educational and provided as is, without warranty of any kind, under the <a href={`${repoUrl}/blob/main/LICENSE`} className="font-medium text-brand-dark underline underline-offset-2" target="_blank" rel="noopener noreferrer">MIT license</a>.</>,
  "The scripts are learning examples. They have not had a formal security audit and they are not production tools. They can behave differently on your system, and they can cause data loss or service disruption if you run them on the wrong target or misuse them.",
  "The authors and contributors are not liable for damage, data loss, downtime or legal consequences that result from using this material. You use it at your own risk.",
  "Nothing here is legal, security or professional advice. Ask a qualified professional before you test a system that matters.",
  "Lessons marked Draft are still under review. Check their references yourself.",
  "Community contributions are merged by the maintainer, but a merge is not a safety audit. Read the code yourself.",
];

export default function RulesPage() {
  return (
    <Page narrow>
      <Breadcrumb trail={[{ label: "Overview", href: "/" }, { label: "Rules of use" }]} />

      <header className={`${card} mt-5 space-y-3 p-6 sm:p-8`}>
        <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">Rules of use and disclaimer</h1>
        <p className="max-w-3xl leading-relaxed text-muted">
          This guide explains how attacks work so defenders can detect and stop them. Read this page before you run any script from it. It applies to every page and script on this site.
        </p>
      </header>

      <section aria-labelledby="rules-heading" className={`${card} mt-6 p-6 sm:p-8`}>
        <h2 id="rules-heading" className="text-[1.375rem] font-semibold tracking-tight text-heading">The rules</h2>
        <ol className="mt-5 divide-y divide-line">
          {rules.map((rule, index) => (
            <li key={rule.title} className="flex gap-4 py-4 first:pt-0">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-brand/40 text-sm font-semibold text-brand-dark">{index + 1}</span>
              <div>
                <h3 className="font-semibold text-heading">{rule.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{rule.text}</p>
              </div>
            </li>
          ))}
          <li className="flex gap-4 pt-4">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-brand/40 text-sm font-semibold text-brand-dark">{rules.length + 1}</span>
            <div>
              <h3 className="font-semibold text-heading">Report safety problems</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                If you find a bug or a safety gap in a script or lesson, <a href={`${repoUrl}/issues`} className="font-medium text-brand-dark underline underline-offset-2" target="_blank" rel="noopener noreferrer">open an issue on GitHub</a> so it can be fixed.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section aria-labelledby="disclaimer-heading" className={`${card} mt-6 p-6 sm:p-8`}>
        <h2 id="disclaimer-heading" className="text-[1.375rem] font-semibold tracking-tight text-heading">Disclaimer</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
          {disclaimer.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </section>

      <section aria-labelledby="privacy-heading" className={`${card} mt-6 p-6 sm:p-8`}>
        <h2 id="privacy-heading" className="text-[1.375rem] font-semibold tracking-tight text-heading">Privacy</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
          <p>This site has no accounts or forms, and its code contains no analytics or tracking scripts. It loads no third-party fonts. Your theme choice is saved in your browser and is never sent anywhere.</p>
          <p>The site is hosted on Vercel, which may keep standard server logs of requests. Links to GitHub and to standards bodies leave this site and follow the policies of those sites.</p>
        </div>
      </section>

      <p className="mt-6 text-sm text-muted">
        Some labs add their own safety rules, shown at the top of the lesson. <Link href="/modules/" className="font-medium text-brand-dark underline underline-offset-2">Browse the modules</Link>.
      </p>
    </Page>
  );
}
