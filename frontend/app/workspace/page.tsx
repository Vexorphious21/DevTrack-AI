import { Preview } from "../../components/Hero";
import Link from "next/link";
export default function Page() {
  return (
    <div className="grid gap-10 md:grid-cols-2 py-16">
      <section>
        <h1 className="text-4xl font-bold">Workspace</h1>
        <p className="text-slate-300 leading-7 my-5">
          Preview the editor and console with a sample JavaScript file. Live
          execution comes later.
        </p>
        <Link href="/review" className="text-mint">
          View sample review →
        </Link>
      </section>
      <div className="min-w-0">
        <Preview />
        <div className="panel mt-4 p-5 font-mono text-sm">
          Console · average([2, 6]) → 4
        </div>
      </div>
    </div>
  );
}
