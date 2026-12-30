// Typographic clean-up for rendered text, so line breaks hold at every width:
// a number stays with its unit, no block ends on a line of one or two characters,
// and a Chinese heading breaks at punctuation in Safari and WeChat as it does in Chrome.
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

// Under `word-break: keep-all` Safari and WeChat on iPhone do not break after Chinese punctuation: two clauses become one
// unbreakable run that is cut wherever the line fills up. A zero-width space marks the break; a short Latin word stays with its phrase.
function markBreaks(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let previous = null;
  while (walker.nextNode()) {
    const node = walker.currentNode,
      parent = node.parentElement;
    if (!node.data.trim() || parent.closest("svg") || getComputedStyle(parent).wordBreak !== "keep-all") continue;
    const block = blockOf(parent, root);
    if (previous?.block === block && /[，、；：。！？]$/.test(previous.node.data) && !/^[”’）》」』]/.test(node.data)) previous.node.data += "\u200b";
    node.data = node.data
      .replace(/([，、；：。！？][”’）》」』]*)(?=[^，、；：。！？”’）》」』\s])/g, "$1\u200b")
      .replace(/([㐀-鿿]) ([A-Za-z]{1,6}) (?=[㐀-鿿])/g, "$1\u00a0$2\u00a0");
    previous = { node, block };
  }
}

export function typeset(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    if (node.parentElement.closest("svg")) continue;
    node.data = node.data
      .replace(/(\d[%+]?) (?=[㐀-鿿])/g, "$1 ") // 10.9 元
      .replace(/(\d)(?=[㐀-鿿])/g, "$1⁠") // 8折
      .replace(/ vs\. /g, " vs. ");
  }
  if (!en) markBreaks(root);
  // Every block that holds running text.
  const blocks = new Set();
  for (const el of root.querySelectorAll("*")) {
    if (el.closest("svg") || ![...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) continue;
    blocks.add(blockOf(el, root));
  }
  // English headings are justified, so glueTail frees the last word they were authored with; Chinese headings are balanced in CSS.
  for (const block of blocks) if ((en || !/^H[1-4]$/.test(block.tagName)) && block.textContent.trim().length >= 10) glueTail(block);
}

// How a justified heading sits: its widest word gap in ems (a lone word that falls short of the edge counts as one),
// and whether a block of it ends on a stub.
function measure(heading) {
  const lines = [],
    size = parseFloat(getComputedStyle(heading).fontSize),
    walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode,
      block = blockOf(node.parentElement, heading);
    for (const word of node.data.matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      for (const box of range.getClientRects()) {
        const line = lines[lines.length - 1];
        if (line?.block === block && Math.abs(line.top - box.top) < box.height / 2) {
          line.gap = Math.max(line.gap, (box.left - line.right) / size);
          line.right = box.right;
        } else lines.push({ block, top: box.top, left: box.left, right: box.right, gap: 0 });
      }
    }
  }
  let gap = 0,
    stub = false;
  lines.forEach((line, i) => {
    if (lines[i + 1]?.block === line.block) gap = Math.max(gap, line.gap, (line.block.getBoundingClientRect().right - line.right) / size);
    else if (lines[i - 1]?.block === line.block && line.right - line.left < line.block.clientWidth * 0.2) stub = true;
  });
  return { gap, stub };
}

// English headings are justified. Large type holds few words a line, so plain justification tears them apart. Each heading is laid
// out at a few size steps, with or without a trace of tracking, and keeps the setting with the smallest word gaps; no word is hyphenated.
// Headings of one size in one section share a size step, so neighbouring cards match. One that no setting closes stays ragged.
const sizeSteps = [1, 1.03, 1.06, 1.09, 0.97, 0.94, 0.91, 0.88, 0.85, 0.82, 0.79],
  trackings = [0, 0.012, 0.024],
  widestGap = 1.25;
const settings = sizeSteps.flatMap((step) => trackings.map((track) => ({ step, track })));
export function fitHeadings(root) {
  if (!en) return;
  const headings = [...root.querySelectorAll("h2, h3, h4")].map((el) => {
    el.style.cssText = "";
    return { el };
  });
  for (const h of headings) {
    const style = getComputedStyle(h.el);
    h.size = parseFloat(style.fontSize);
    h.track = parseFloat(style.letterSpacing) || 0;
    h.group = `${h.el.closest("section, header")?.id}/${h.el.tagName}/${h.size}`;
  }
  const apply = (h, { step, track }) => {
    h.el.style.fontSize = `${h.size * step}px`;
    h.el.style.letterSpacing = `${h.track * step + h.size * step * track}px`;
  };
  // One layout per setting: write every heading, then read every heading.
  const results = settings.map((setting) => {
    headings.forEach((h) => apply(h, setting));
    return headings.map((h) => measure(h.el));
  });
  const cost = ({ step, track }, { gap, stub }) =>
    (gap > widestGap ? 2.2 : Math.max(gap, 0.45)) + Math.abs(1 - step) * 2 + track * 3 + (stub ? 0.25 : 0);
  const best = (i, step) =>
    settings.reduce((b, s, k) => (s.step === step && (b < 0 || cost(s, results[k][i]) < cost(settings[b], results[b][i])) ? k : b), -1);
  const groups = new Map();
  headings.forEach((h, i) => groups.set(h.group, [...(groups.get(h.group) ?? []), { h, i }]));
  for (const members of groups.values()) {
    const total = (step) => members.reduce((sum, { i }) => sum + cost(settings[best(i, step)], results[best(i, step)][i]), 0);
    const step = sizeSteps.reduce((b, s) => (total(s) < total(b) ? s : b));
    for (const { h, i } of members) {
      const k = best(i, step),
        ragged = results[k][i].gap > widestGap;
      apply(h, ragged ? { step, track: 0 } : settings[k]);
      if (ragged) {
        h.el.style.textAlign = "start";
        h.el.style.textWrap = "balance";
      }
    }
  }
}
