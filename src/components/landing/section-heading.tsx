import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal>
      <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
        {eyebrow ? (
          <span className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            {eyebrow}
          </span>
        ) : null}
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
        {description ? (
          <p className="mt-4 text-lg text-muted-foreground text-pretty">{description}</p>
        ) : null}
      </div>
    </Reveal>
  );
}
