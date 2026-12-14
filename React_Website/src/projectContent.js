import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { visit } from "unist-util-visit";
import { resolveReadmeImage, resolveReadmeLink } from "./projectPaths.js";

// The Markdown pipeline lives here so the main bundle can import projectPaths.js without it.
export {
  encodeRepositoryPath,
  getProjectReadmeKey,
  githubFileUrl,
  isExternalProjectUrl,
  resolveReadmeImage,
  resolveReadmeLink,
  resolveRepositoryPath,
} from "./projectPaths.js";

export const readmeRehypePlugins = [rehypeRaw, rehypeSanitize];

export function parseReadme(markdown) {
  const processor = unified().use(remarkParse).use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw).use(rehypeSanitize);
  return processor.runSync(processor.parse(markdown));
}

export function readmeImageSources(markdown) {
  const sources = [];
  visit(parseReadme(markdown), "element", (node) => {
    if (node.tagName === "img" && node.properties?.src) sources.push(String(node.properties.src));
  });
  return sources;
}

// Run after sanitization so both Markdown images and HTML <img> use the same rules.
export function rehypeProjectUrls({ directory, repository, baseUrl, publicFiles }) {
  return (tree) => visit(tree, "element", (node) => {
    if (node.tagName === "img" && node.properties.src) {
      node.properties.src = resolveReadmeImage(String(node.properties.src), directory, baseUrl);
    }
    if (node.tagName === "a" && node.properties.href) {
      node.properties.href = resolveReadmeLink(String(node.properties.href), directory, repository, baseUrl, publicFiles);
    }
  });
}
