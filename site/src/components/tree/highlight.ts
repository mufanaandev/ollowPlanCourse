import hljs from "highlight.js/lib/core";
import css from "highlight.js/lib/languages/css";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";

hljs.registerLanguage("css", css);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("xml", xml);

const languages: Record<string, string> = {
  css: "css",
  json: "json",
  mjs: "javascript",
  svg: "xml",
  ts: "typescript",
  tsx: "typescript",
};

/** HTML of the coloured code, or null for a kind of file shown as plain text. */
export function highlight(code: string, fileName: string): string | null {
  const language = languages[fileName.split(".").pop() ?? ""];
  // highlight.js escapes the code itself, so the result is safe to insert.
  return language ? hljs.highlight(code, { language }).value : null;
}
