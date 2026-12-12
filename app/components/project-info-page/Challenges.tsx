import { parseTextToJSX } from "../../lib/parseTextToJSX";

interface ChallengesProps {
  challenges?: ProjectChallenge[];
}

export default function Challenges({ challenges }: ChallengesProps) {

  if (!challenges || challenges.length === 0) return null;

  return (
    <section className="mb-16 md:mb-20">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-6">Challenges & Solutions</h2>
      <div className="border-t border-border">
        {challenges.map((challenge) => (
          <article
            key={challenge.title}
            className="grid gap-x-12 gap-y-3 border-b border-border py-8 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
          >
            <h3 className="text-lg font-semibold text-foreground text-balance">{challenge.title}</h3>
            <div className="case-prose">
              {challenge.paragraphs.map((line, idx) => (
                <p key={idx}>{parseTextToJSX(line)}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
