import MarkdownIt from "markdown-it";
import { isExternalLink } from "./utils";

type MdToken = {
  attrGet(name: string): string | null;
  attrSet(name: string, value: string): void;
};

type MdRenderer = {
  renderToken(tokens: MdToken[], idx: number, options: unknown): string;
};

export function renderMarkdown(content: string, basePath: string): string {
  const md = new MarkdownIt({
    html: true,
    linkify: true
  });

  md.renderer.rules.link_open = (
    tokens: MdToken[],
    idx: number,
    options: unknown,
    _env: unknown,
    self: MdRenderer
  ) => {
    const token = tokens[idx];
    const href = token.attrGet("href");
    if (href) {
      if (!isExternalLink(href) && basePath) {
        const cleanedBase = basePath.replace(/\/$/, "");
        const cleanedHref = href.replace(/^\.\//, "");
        token.attrSet("href", `${cleanedBase}/${cleanedHref}`);
      }
      token.attrSet("target", "_blank");
      token.attrSet("rel", "noopener noreferrer");
    }
    return self.renderToken(tokens, idx, options);
  };

  return md.render(content);
}
