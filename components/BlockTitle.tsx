const PAIR = /\b((?:in|on|at|to|of|for|by|with|from|and|that) (?:the|a|an|my))\b/i;

/** Title text with pairs of little words, such as "on the", shrunk and stacked. Use inside `block-type`. */
export function BlockTitle({ children }: { children: string }) {
  // Splitting on a group keeps the matches, which land on the odd indexes
  return children.split(PAIR).map((part, index) => {
    if (index % 2 === 0) return part;
    const [first, second] = part.split(" ");
    return (
      <span key={index} className="inline-block text-[0.43em] leading-[0.92] align-[0.09em]">
        {first} <br />
        {second}
      </span>
    );
  });
}
