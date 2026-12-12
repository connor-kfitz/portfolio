import ScrollReveal from "../shared/ScrollReveal";
import MetricValue from "./MetricValue";

import { parseTextToJSX } from "../../lib/parseTextToJSX";

interface OutcomesProps {
  metrics?: ProjectMetric[];
  outcomes?: string[];
}

export default function Outcomes({ metrics, outcomes }: OutcomesProps) {

  const hasMetrics = !!metrics && metrics.length > 0;
  const hasOutcomes = !!outcomes && outcomes.length > 0;

  if (!hasMetrics && !hasOutcomes) return null;

  return (
    <section className="mb-16 md:mb-20">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-6">Results</h2>

      {/* Metrics */}
      {hasMetrics && (
        <ScrollReveal as="div" className="mb-8">
          <dl className={`grid grid-cols-2 gap-x-8 gap-y-8 border-y border-border py-8 md:py-10 ${metrics.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
            {metrics.map((metric, index) => (
              <div
                key={metric.label}
                className="metric-rise flex flex-col-reverse gap-2"
                style={{ "--i": index } as React.CSSProperties}
              >
                <dt className="text-sm md:text-base text-muted-foreground text-pretty">{metric.label}</dt>
                <dd className="text-4xl md:text-5xl font-bold tracking-tight text-foreground tabular-nums"><MetricValue value={metric.value} delay={index * 90}/></dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      )}

      {hasOutcomes && (
        <div className="case-prose">
          {outcomes.map((line, idx) => (
            <p key={idx}>{parseTextToJSX(line)}</p>
          ))}
        </div>
      )}
    </section>
  );
}
