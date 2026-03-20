import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4">
      {/* Hero */}
      <section className="py-20 text-center">
        <h1 className="mb-4 text-5xl font-bold tracking-tight text-va-blue">
          Turn your service history into a winning VA statement
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600">
          AI co-pilot that triples personal-statement quality &amp; decodes VA
          jargon so you get the rating you earned&mdash;faster, without lawyers.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/statement-generator" className="btn-primary text-lg">
            Write My Statement
          </Link>
          <Link href="/decoder" className="btn-secondary text-lg">
            Decode a Letter
          </Link>
        </div>
      </section>

      {/* Pain points */}
      <section className="grid gap-8 pb-20 md:grid-cols-3">
        <div className="card text-center">
          <p className="mb-2 text-4xl font-bold text-va-red">72%</p>
          <p className="text-sm text-gray-600">
            of first-time VA claims are denied. Most because the personal
            statement was unclear or incomplete.
          </p>
        </div>
        <div className="card text-center">
          <p className="mb-2 text-4xl font-bold text-va-gold">187 days</p>
          <p className="text-sm text-gray-600">
            average wait for a first decision&mdash;34% longer when evidence is
            marked &ldquo;unclear.&rdquo;
          </p>
        </div>
        <div className="card text-center">
          <p className="mb-2 text-4xl font-bold text-va-green">$13k</p>
          <p className="text-sm text-gray-600">
            median back-pay left on the table per under-rated condition.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="pb-20">
        <h2 className="mb-10 text-center text-3xl font-bold text-va-blue">
          How It Works
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              step: "1",
              title: "Answer 6 Simple Questions",
              desc: "Our guided wizard walks you through service history, condition, events, symptoms, and nexus.",
            },
            {
              step: "2",
              title: "AI Drafts Your Statement",
              desc: "Claude generates a <750-word personal statement written at an 8th-grade reading level.",
            },
            {
              step: "3",
              title: "Review, Edit & Export",
              desc: "Fine-tune the draft, then download as PDF or copy directly into eBenefits.",
            },
          ].map((item) => (
            <div key={item.step} className="card">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-va-blue text-lg font-bold text-white">
                {item.step}
              </div>
              <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing preview */}
      <section className="pb-20">
        <h2 className="mb-10 text-center text-3xl font-bold text-va-blue">
          Simple Pricing
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="card">
            <h3 className="mb-1 text-lg font-bold">Free</h3>
            <p className="mb-4 text-3xl font-bold">$0</p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>1 statement per month</li>
              <li>1 letter decode per month</li>
              <li>Watermarked export</li>
            </ul>
          </div>
          <div className="card border-va-blue ring-2 ring-va-blue">
            <h3 className="mb-1 text-lg font-bold text-va-blue">Pro</h3>
            <p className="mb-4 text-3xl font-bold">
              $29<span className="text-base font-normal text-gray-500">/mo</span>
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Unlimited statements</li>
              <li>Unlimited letter decodes</li>
              <li>Buddy-letter generator</li>
              <li>Priority support</li>
            </ul>
          </div>
          <div className="card">
            <h3 className="mb-1 text-lg font-bold">Elite</h3>
            <p className="mb-4 text-3xl font-bold">
              $499<span className="text-base font-normal text-gray-500"> one-time</span>
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Everything in Pro</li>
              <li>Human expert review</li>
              <li>1-on-1 Zoom call</li>
              <li>Limited to 50/month</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
