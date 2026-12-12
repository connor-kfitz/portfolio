interface FeaturesProps {
  features?: string[];
}

export default function Features({ features }: FeaturesProps) {

  if (!features || features.length === 0) return null;

  return (
    <section className="mb-16 md:mb-20">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-6">Key Features</h2>
      <ul className="grid md:grid-cols-2 md:gap-x-12">
        {features.map((feature) => (
          <li
            key={feature}
            className="py-4 border-t border-border text-foreground text-pretty first:border-t-0 first:pt-0 md:[&:nth-child(2)]:border-t-0 md:[&:nth-child(2)]:pt-0"
          >
            {feature}
          </li>
        ))}
      </ul>
    </section>
  );
}
