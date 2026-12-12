import { parseTextToJSX } from "../../lib/parseTextToJSX";

interface OverviewProps {
  overview?: string[];
}

export default function Overview({ overview }: OverviewProps) {

  if (!overview || overview.length === 0) return null;

  return (
    <section className="mb-16 md:mb-20">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-5">Overview</h2>
      <div className="case-prose">
        {overview.map((line, idx) => (
          <p key={idx}>{parseTextToJSX(line)}</p>
        ))}
      </div>
    </section>
  );
}
