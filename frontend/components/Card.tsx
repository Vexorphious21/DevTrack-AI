import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function Card({
  title,
  description,
  image,
  action,
}: {
  title: string;
  description: string;
  image: string;
  action?: string;
}) {
  const content = (
    <>
      <div className="flex justify-between">
        <img width="38" height="38" src={image} alt="" />
        {action && (
          <ArrowUpRight className="text-slate-400 group-hover:text-mint" />
        )}
      </div>
      <h2 className="text-xl font-semibold mt-5 mb-2">{title}</h2>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </>
  );
  return action ? (
    <Link
      href={action}
      className="panel group p-6 hover:border-mint/60 transition"
    >
      {content}
    </Link>
  ) : (
    <article className="panel p-6">{content}</article>
  );
}
