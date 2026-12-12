import { Check } from "lucide-react";

interface FeaturesProps {
  features?: string[];
}

export default function Features({ features }: FeaturesProps) {

  if (!features || features.length === 0) return null;

  return (
    <section className="mb-16 md:mb-20">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-6">Key Features</h2>
      <ul className="grid md:grid-cols-2 gap-x-12 gap-y-4">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-foreground text-pretty">
            <span aria-hidden="true" className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Check className="size-3" strokeWidth={3}/>
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </section>
  );
}
