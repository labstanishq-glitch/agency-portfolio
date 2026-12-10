import type { BlogBlock } from "@/lib/blog";

type BlogPostBodyProps = {
  blocks: BlogBlock[];
};

export function BlogPostBody({ blocks }: BlogPostBodyProps) {
  return (
    <div className="editorial-prose reading-width">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2
              key={`${block.type}-${index}`}
              className="!mt-10 font-display text-xl font-semibold tracking-tight text-light-cream"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "ul") {
          return (
            <ul
              key={`${block.type}-${index}`}
              className="list-disc space-y-2 pl-5 text-zinc-400"
            >
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={`${block.type}-${index}`} className="text-zinc-400">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}