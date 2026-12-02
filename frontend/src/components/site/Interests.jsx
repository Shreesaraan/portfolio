import { Reveal, SectionHead } from "./Reveal";
import { publicAsset } from "@/lib/publicAsset";

const INTERESTS = [
  {
    title: "Running",
    image: publicAsset("running.jpg"),
    alt: "Runner following a coastal mountain road",
    detail: "Time outdoors, steady effort, one kilometre at a time.",
  },
  {
    title: "Crime novels",
    image: publicAsset("novels.jpg"),
    alt: "A stack of Agatha Christie crime novels",
    detail: "Following the clues until the whole story makes sense.",
  },
  {
    title: "Anime",
    image: publicAsset("anime.jpeg"),
    alt: "Anime illustration",
    detail: "Distinctive worlds, bold art, and stories worth revisiting.",
  },
];

export const Interests = () => (
  <section id="interests" data-testid="interests-section" className="section">
    <div className="container-x">
      <SectionHead index="06" kicker="Interests" title="Off the clock." />
      <div className="grid gap-5 md:grid-cols-3">
        {INTERESTS.map((interest, index) => (
          <Reveal key={interest.title} delay={index * 0.08}>
            <article data-testid={`interest-card-${index + 1}`} className="h-full overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-[hsl(var(--primary)/0.45)]">
              <figure>
                <div className="group relative aspect-[4/3] overflow-hidden bg-muted">
                  <img src={interest.image} alt={interest.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" aria-hidden="true" />
                  <span className="absolute left-4 top-4 font-mono text-xs text-white/80">0{index + 1}</span>
                  <h3 className="absolute bottom-4 left-5 font-display text-2xl font-semibold text-white">{interest.title}</h3>
                </div>
                <figcaption className="p-5">
                  {interest.detail && <p className="text-sm leading-relaxed text-muted-foreground">{interest.detail}</p>}
                  {interest.credit && <a href={interest.source} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[11px] text-muted-foreground underline decoration-border underline-offset-2 hover:text-foreground">{interest.credit}</a>}
                </figcaption>
              </figure>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
