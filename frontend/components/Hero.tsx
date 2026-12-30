import Link from "next/link";
import { ArrowRight, GitBranch, Sparkles } from "lucide-react";
export function Preview({ review = false }: { review?: boolean }) {
  return (
    <div className="panel min-w-0 shadow-2xl overflow-hidden">
      <div className="flex gap-2 items-center px-5 py-4 bg-white/4 text-sm">
        <i className="text-amber-300 font-mono not-italic">JS</i> average.js{" "}
        <GitBranch className="ml-auto text-slate-400" size={16} />
        main
      </div>
      <pre className="px-4 py-6 leading-8 text-[clamp(11px,2.7vw,15px)] whitespace-pre-wrap break-words">
        <b>1 </b>
        <em>function</em> <span className="text-mint">average</span>(values){" "}
        {"{"}
        {"\n"}
        <b>2 </b>
        <em>const</em> sum = values.reduce({"\n"}
        <b>3 </b>(a, b) =&gt; a + b, 0){"\n"}
        <b>4 </b>
        <em>return</em> sum / values.length{"\n"}
        <b>5 </b>
        {"}"}
      </pre>
      <div className="bg-mint/5 p-5 border-t border-mint/20">
        <div className="flex items-center gap-2 text-mint font-semibold text-sm">
          <Sparkles size={17} />
          AI review · Line 4
        </div>
        <p className="mt-2 text-slate-200 text-sm leading-6">
          An empty array returns NaN.{" "}
          {review
            ? "Decide whether an empty list should return null or throw an error, then test that case."
            : "Add a check before dividing by the array length."}
        </p>
      </div>
    </div>
  );
}
export default function Hero() {
  return (
    <div className="grid md:grid-cols-2 items-center gap-10 py-12 lg:py-20">
      <div>
        <p className="font-mono text-mint text-xs tracking-widest mb-5">
          JAVASCRIPT WORKSPACE
        </p>
        <h1 className="text-[clamp(38px,5vw,76px)] leading-[1.06] tracking-[-.055em] font-bold">
          From first draft
          <br />
          to <span className="text-mint">clean commit.</span>
        </h1>
        <p className="text-slate-300 text-lg leading-7 mt-6 max-w-md">
          Write JavaScript, catch mistakes with AI review and share your
          progress with a mentor.
        </p>
        <Link
          href="/workspace"
          className="inline-flex gap-4 mt-7 items-center bg-mint rounded-lg py-3 px-5 text-black font-semibold hover:bg-white"
        >
          Open workspace <ArrowRight size={19} />
        </Link>
      </div>
      <Preview />
    </div>
  );
}
