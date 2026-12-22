import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const app = join(root, "src/app");
const output = join(root, "src/lib/article-catalog.generated.json");
const updates = JSON.parse(readFileSync(join(root, "src/lib/article-updates.json"), "utf8"));
const utilityRoutes = new Set(["/about", "/start-here", "/editorial-policy", "/contact", "/privacy-policy", "/disclaimer"]);
const sameDayOrder = [
  "/sleep/can-you-catch-up-on-sleep",
  "/sleep/why-is-my-hrv-so-low",
  "/sleep/tired-despite-high-sleep-score",
  "/peptides/do-collagen-supplements-work",
];

function* pages(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && !entry.name.startsWith("_") && !entry.name.includes("[")) {
      yield* pages(join(dir, entry.name));
    } else if (/^page\.[jt]sx?$/.test(entry.name)) {
      yield join(dir, entry.name);
    }
  }
}

// Inspect literal metadata only. Never execute an article to index it.
function getMetadata(file) {
  const tree = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
  const vars = new Map();
  function unwrap(node) {
    while (node && (ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isParenthesizedExpression(node))) node = node.expression;
    return node;
  }
  for (const statement of tree.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const { name, initializer } of statement.declarationList.declarations) {
      if (ts.isIdentifier(name)) vars.set(name.text, initializer);
      else if (ts.isArrayBindingPattern(name)) {
        const array = unwrap(initializer);
        if (!array || !ts.isArrayLiteralExpression(array)) continue;
        name.elements.forEach((entry, i) => {
          if (ts.isBindingElement(entry) && ts.isIdentifier(entry.name)) vars.set(entry.name.text, array.elements[i]);
        });
      }
    }
  }
  function value(expression, seen = new Set()) {
    const node = unwrap(expression);
    if (!node) return undefined;
    if (ts.isStringLiteralLike(node)) return node.text;
    if (ts.isArrayLiteralExpression(node)) return node.elements.map((entry) => value(entry, seen));
    if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
    if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
    if (ts.isIdentifier(node) && !seen.has(node.text)) return value(vars.get(node.text), new Set([...seen, node.text]));
    if (ts.isPropertyAccessExpression(node)) return value(node.expression, seen)?.[node.name.text];
    if (ts.isObjectLiteralExpression(node)) {
      return Object.fromEntries(node.properties.flatMap((prop) => {
        const key = prop.name && (ts.isIdentifier(prop.name) || ts.isStringLiteralLike(prop.name)) ? prop.name.text : undefined;
        if (!key) return [];
        if (ts.isPropertyAssignment(prop)) return [[key, value(prop.initializer, seen)]];
        if (ts.isShorthandPropertyAssignment(prop)) return [[key, value(prop.name, seen)]];
        return [];
      }));
    }
  }
  return value(vars.get("metadata"));
}

function category(href) {
  if (href.startsWith("/sleep/")) return "Sleep";
  if (href.startsWith("/peptide") || href === "/fda-peptide-status" || href === "/how-to-identify-fake-peptides") return "Peptides";
  if (href.startsWith("/recovery/")) return "Recovery";
  if (href.startsWith("/supplements/")) return "Supplements";
  if (href.startsWith("/red-light/")) return "Red Light";
  return "Research";
}
function isoDay(date) {
  if (!date) return undefined;
  const day = date.slice(0, 10);
  const formatted = new Date(day + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(formatted.getTime()) || formatted.toISOString().slice(0, 10) !== day) {
    throw new Error("Invalid article date: " + date);
  }
  return day;
}

const articles = [];
for (const file of pages(app)) {
  const href = "/" + relative(app, file).split(sep).slice(0, -1).filter((part) => !part.startsWith("(")).join("/");
  if (utilityRoutes.has(href)) continue;
  const m = getMetadata(file);
  if (m?.openGraph?.type !== "article" || m.robots?.index === false || m.robots?.googleBot?.index === false || (typeof m.robots === "string" && /\bnoindex\b/i.test(m.robots))) continue;
  if (m.alternates?.canonical !== href) throw new Error("Article needs a matching canonical path: " + href);
  const title = m.title ?? m.openGraph.title;
  const description = m.description ?? m.openGraph.description;
  if (typeof title !== "string" || !title.trim() || typeof description !== "string" || !description.trim()) {
    throw new Error("Missing literal article title or description: " + href);
  }
  const published = isoDay(m.openGraph.publishedTime);
  const update = updates[href];
  const updated = isoDay(update?.updated ?? m.openGraph.modifiedTime);
  if (published && updated && updated < published) throw new Error("Article revision predates publication: " + href);
  if (articles.some((article) => article.href === href)) throw new Error("Duplicate article route: " + href);
  const firstImage = Array.isArray(m.openGraph.images) ? m.openGraph.images[0] : m.openGraph.images;
  const imagePath = typeof firstImage === "string" ? firstImage : firstImage?.url;
  const image = typeof imagePath === "string" && /^\/images\/editorial\/[a-z0-9-]+\.(?:png|webp|jpe?g|avif)$/.test(imagePath) ? imagePath : undefined;
  if (image && !existsSync(join(root, "public", image))) throw new Error("Missing editorial image: " + image);
  articles.push({ href, title, description, category: category(href), published, updated, updateNote: update?.note, image });
}
for (const href of Object.keys(updates)) {
  if (!articles.some((article) => article.href === href)) throw new Error("Update note does not point to a listed article: " + href);
}
const tieRank = (href) => sameDayOrder.includes(href) ? sameDayOrder.indexOf(href) : sameDayOrder.length;
articles.sort((a, b) => (b.published ?? "").localeCompare(a.published ?? "") || tieRank(a.href) - tieRank(b.href) || a.title.localeCompare(b.title));
const json = JSON.stringify(articles, null, 2) + "\n";
if (process.argv.includes("--check")) {
  if (readFileSync(output, "utf8") !== json) throw new Error("Article catalog is out of date; run npm run catalog:generate.");
} else if (!existsSync(output) || readFileSync(output, "utf8") !== json) {
  writeFileSync(output, json);
}
console.log(`Article catalog: ${articles.length} indexable articles, ${articles.filter((a) => a.published).length} with verified publication dates.`);
