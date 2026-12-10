// Typographic clean-up for rendered text, so line breaks hold at every width:
// a number stays with its unit, and no block ends on a line of one or two characters.
import { en } from "./lang.js";

// The block an element's text is laid out in: the nearest ancestor that is not inline.
function blockOf(el, root) {
  while (el !== root && getComputedStyle(el).display === "inline") el = el.parentElement;
  return el;
}

// The last text node laid out in this block itself, not in a nested block.
function lastText(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let last = null;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.data.trim() && blockOf(node.parentElement, el) === el) last = node;
  }
  return last;
}

// Chinese: the last two characters and the closing marks share a line. English: the last two words do, in ragged blocks only.
// A longer tail empties the line above, and justification then pulls that line apart.
function glueTail(el) {
  const node = lastText(el);
  if (!node || node.parentElement.closest("svg, .nw")) return;
  if (en) {
    // A justified block takes no glued tail, hand-authored &nbsp; included: the glue empties the line above into wide word gaps.
    if (getComputedStyle(el).textAlign === "justify") node.data = node.data.replace(/\u00a0(\S{1,12})\s*$/, " $1");
    else node.data = node.data.replace(/ (\S{1,12})\s*$/, "\u00a0$1");
    return;
  }
  // A link label is a flex row: a glued tail would become its own item, set apart by the gap.
  if (node.parentElement.closest(".more")) return;
  const text = node.data.trimEnd();
  let cut = text.length;
  while (cut > 0 && /[。，、；：！？”’）》」』…]/.test(text[cut - 1])) cut--;
  cut -= 2;
  while (cut > 0 && /[A-Za-z0-9.%⁠ ]/.test(text[cut - 1]) && /[A-Za-z0-9.%⁠ ]/.test(text[cut])) cut--;
  if (cut <= 0) return;
  node.data = text;
  const tail = node.splitText(cut),
    span = document.createElement("span");
  span.className = "nw";
  tail.replaceWith(span);
  span.append(tail);
}

export function typeset(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    if (node.parentElement.closest("svg")) continue;
    node.data = node.data
      .replace(/(\d%?) (?=[㐀-鿿])/g, "$1 ") // 10.9 元
      .replace(/(\d)(?=[㐀-鿿])/g, "$1⁠") // 8折
      .replace(/ vs\. /g, " vs. ");
  }
  // Every block that holds running text; headings are balanced in CSS instead.
  const blocks = new Set();
  for (const el of root.querySelectorAll("*")) {
    if (el.closest("svg") || ![...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) continue;
    blocks.add(blockOf(el, root));
  }
  for (const block of blocks) if (!/^H[1-4]$/.test(block.tagName) && block.textContent.trim().length >= 10) glueTail(block);
}
