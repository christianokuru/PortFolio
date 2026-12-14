import Link from "next/link";
import Image from "next/image";
import { PERSON } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "CV",
  description:
    "CV of Okuru Christian, a frontend-focused full-stack developer in Lagos, Nigeria: projects, experience and skills.",
  path: "/cv",
});

// Page previews rendered from the PDF. Re-render them (pdftoppm -r 150) whenever the CV changes.
const PAGES = ["/cv/page-1.webp", "/cv/page-2.webp"];
const UPDATED = "December 2026";

const FACTS = [
  { label: "Role", value: "Full-stack, frontend-focused" },
  { label: "Based in", value: "Lagos · WAT (UTC+1)" },
  { label: "Works", value: "Remote, worldwide" },
  { label: "Core stack", value: "Next.js · Nuxt · Postgres" },
];

function Icon({ d }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CV() {
  const pdf = encodeURI(PERSON.cvPath);

  return (
    <section className="wrap pt-10 md:pt-16 lg:pt-20">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="t-small text-quiet">Curriculum vitae · Updated {UPDATED}</p>
          <h1 className="t-hero mt-3 max-w-[14ch]">
            The work, <span className="t-italic">on paper.</span>
          </h1>
          <p className="t-body mt-5 max-w-[44ch]">
            Projects with live links and code, experience and skills, in two pages. Read it here,
            open it full screen, or download a copy.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
          <a href={pdf} download className="pill pill-dark pill-lg">
            <Icon d="M6 1.5v6.5M3.2 5.4 6 8l2.8-2.6M2 10.5h8" /> Download PDF
          </a>
          <a href={pdf} target="_blank" rel="noopener noreferrer" className="pill pill-soft pill-lg">
            <Icon d="M4 2H2v8h8V8M7 2h3v3M10 2 5.5 6.5" /> Open full screen
          </a>
        </div>
      </div>

      {/* Quick facts for a recruiter skimming before reading */}
      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 md:grid-cols-4 lg:mt-14">
        {FACTS.map((f) => (
          <div key={f.label}>
            <dt className="t-small text-quiet">{f.label}</dt>
            <dd className="mt-1 text-[15px] leading-snug">{f.value}</dd>
          </div>
        ))}
      </dl>

      {/* Desktop: the real PDF, so every link in it stays clickable */}
      <div className="mt-10 hidden md:block lg:mt-14">
        <div className="mx-auto max-w-[880px] rounded-[20px] bg-paper p-3 lg:p-4">
          {/* Browsers with a PDF viewer show the real file; others fall back to page images */}
          <object
            data={`${pdf}#view=FitH&toolbar=0&navpanes=0`}
            type="application/pdf"
            aria-label="Okuru Christian CV"
            className="block h-[85vh] min-h-[720px] w-full rounded-[12px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_40px_-12px_rgba(0,0,0,0.18)]"
          >
            <div className="h-full space-y-4 overflow-y-auto rounded-[12px] bg-paper">
              {PAGES.map((src, i) => (
                <a key={src} href={pdf} target="_blank" rel="noopener noreferrer" className="block bg-white">
                  <Image src={src} alt={`CV page ${i + 1}`} width={1241} height={1754} sizes="880px" className="h-auto w-full" />
                </a>
              ))}
            </div>
          </object>
        </div>
        <p className="t-small mt-4 text-center text-quiet">
          Not loading?{" "}
          <a href={pdf} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Open the PDF in a new tab
          </a>
          .
        </p>
      </div>

      {/* Phones: PDFs don't embed well, so show crisp page previews that open the real file */}
      <div className="mt-10 space-y-4 md:hidden">
        {PAGES.map((src, i) => (
          <a
            key={src}
            href={pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-[14px] border border-line bg-white shadow-[0_10px_30px_-14px_rgba(0,0,0,0.25)]"
            aria-label={`Open CV page ${i + 1} as PDF`}
          >
            <Image src={src} alt={`CV page ${i + 1}`} width={1241} height={1754} sizes="100vw" className="h-auto w-full" priority={i === 0} />
          </a>
        ))}
        <p className="t-small text-center text-quiet">Tap a page to open the PDF with working links.</p>
      </div>

      <div className="mt-14 flex flex-col items-center gap-3 text-center lg:mt-20">
        <p className="t-body max-w-[36ch]">Like what you see? I’m open to remote roles and freelance work.</p>
        <Link href="/contact" className="pill pill-dark pill-lg">
          Get in touch
        </Link>
      </div>
    </section>
  );
}
