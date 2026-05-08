import { marked } from "marked";
import DOMPurify from "dompurify";

export const renderMarkdown = (markdownText = "") => {
  const rawHtml = marked.parse(markdownText);
  return DOMPurify.sanitize(rawHtml);
};