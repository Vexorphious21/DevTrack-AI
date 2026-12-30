import { Preview } from "../../components/Hero";
import Link from "next/link";
export default function Page() {
  return (
    <div className="grid gap-10 md:grid-cols-2 py-16">
      <section>
        <h1 className="text-4xl font-bold">AI review</h1>
        <p className="text-slate-300 leading-7 my-5">
          Sample feedback on average.js. Check the suggestion against the code
          before making a change.
        </p>
        <Link href="/workspace" className="text-mint">
          Back to workspace →
        </Link>
      </section>
      <div className="min-w-0">
        <Preview review />
        <div className="panel mt-4 p-5 font-mono text-sm">
          Console · average([2, 6]) → 4
        </div>
      </div>
    </div>
  );
}
