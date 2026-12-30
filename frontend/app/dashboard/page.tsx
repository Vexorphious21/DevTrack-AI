import Card from "../../components/Card";
export default function Dashboard() {
  return (
    <>
      <h1 className="text-5xl font-bold mt-16">Dashboard</h1>
      <p className="text-slate-300 my-6">
        A sample week in DevTrack AI. Review your project activity before
        writing a mentor update.
      </p>
      <div className="grid md:grid-cols-3 gap-5">
        {[
          [
            "03 active tasks",
            "Fix empty input, test and document.",
            "workspace",
          ],
          ["07 commits", "Changes on the main branch.", "review"],
          ["05 hours logged", "Across three coding sessions.", "dashboard"],
        ].map(([title, description, id]) => (
          <Card
            key={id}
            title={title}
            description={description}
            image={"/" + id + ".svg"}
          />
        ))}
      </div>
      <section className="panel p-7 mt-6">
        <h2 className="text-xl font-semibold mb-3">Weekly report</h2>
        <p className="text-slate-300">
          I built an average function and tested it with two numbers. Next, I’ll
          decide how it should handle an empty array.
        </p>
      </section>
    </>
  );
}
