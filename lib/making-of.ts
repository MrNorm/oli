import gamesMagazine from "@/assets/making-of/games-magazine.webp";
import scriptName from "@/assets/making-of/script-name.webp";
import tapeShelf from "@/assets/making-of/tape-shelf.webp";
import tvGuide from "@/assets/making-of/tv-guide.webp";

export interface MakingOf {
  /** What the panel covers, and when */
  intro: string;
  /** What the AI did */
  ai: string[];
  /** What Oli decided */
  decided: string[];
  /** What was tried and dropped. Images are 800 by 500 pixels. */
  dropped: { text: string; image?: { src: string; alt: string } }[];
}

/**
 * The "How this was made" panels, by page address. A post or project without an entry shows no panel.
 * They speak for Oli in the first person, so every line must be true and approved by Oli.
 */
const MAKING_OF: Record<string, MakingOf> = {
  "/megabytes/welcome": {
    intro: "Claude and I redid the look of this site in December 2026. Here's who did what.",
    ai: [
      "Drew the mockups, wrote the code, and tested it at phone and desktop sizes.",
      "Turned my answers into a style brief, so the site stays consistent.",
      "Reviewed its own design when I asked, and found two accessibility faults to fix.",
      "Drafted the new wording, this panel included.",
    ],
    decided: [
      "How playful the site could be: six out of ten.",
      "Red, black and white, because that's the 90s to me.",
      "One logo at the top of the homepage. Claude's version had three.",
      "When to go live. Nothing in the redesign was released until I'd said yes.",
    ],
    dropped: [
      {
        text: "A shelf of videotapes. It was tidy but a bit boring, and it was live for less than a day.",
        image: { src: tapeShelf, alt: "Dark homepage with a plain headline above a videotape labelled Digital Projects" },
      },
      {
        text: "A games magazine. It copied the whole format, and I only wanted the best bits.",
        image: { src: gamesMagazine, alt: "Bright blue homepage with a cartoon computer, floppy disks and a yellow starburst" },
      },
      {
        text: "A TV guide, for the same reason.",
        image: { src: tvGuide, alt: "Yellow homepage with a cartoon television above three columns of listings" },
      },
      {
        text: "My surname in script. I asked for it, then dropped it once I'd seen it across the logo.",
        image: { src: scriptName, alt: "OLIVER in white block capitals with Northam in red script across it" },
      },
      { text: "A terminal where an AI answered questions about me. It didn't set the site apart." },
    ],
  },
};

export const getMakingOf = (path: string): MakingOf | undefined => MAKING_OF[path];
