import Hero from "../components/Hero";
import Card from "../components/Card";
export default function Home() {
  return (
    <>
      <Hero />
      <section aria-label="Features" className="grid md:grid-cols-3 gap-5">
        {[
          [
            "Write and run",
            "Explore the JavaScript editor and its output console.",
            "workspace",
          ],
          [
            "Review changes",
            "See a suggested fix for a specific line of code.",
            "review",
          ],
          [
            "Track progress",
            "Follow tasks, commits and time spent on a project.",
            "dashboard",
          ],
        ].map(([title, description, page]) => (
          <Card
            key={page}
            title={title}
            description={description}
            image={"/" + page + ".svg"}
            action={"/" + page}
          />
        ))}
      </section>
    </>
  );
}
