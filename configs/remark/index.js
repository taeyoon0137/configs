/**
 * Copyright 2026 Taeyoon Lee. All rights reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkLintNoUndefinedReferences from "remark-lint-no-undefined-references";
import remarkPresetLintRecommended from "remark-preset-lint-recommended";
import remarkValidateLinks from "remark-validate-links";
import stringWidth from "string-width";

/**
 * ### text
 *
 * Keeps citations such as [FLOW-3] and [1] readable, which Remark would write as "\\[FLOW-3]".
 * One that a parenthesis or colon follows stays escaped, because it would turn into a link.
 */
const text = (node, _parent, state, info) =>
  state.safe(node.value, info).replace(/\\\[((?:[A-Z]+-)?\d+\](?![(:[]))/g, "[$1");

/**
 * ### htmlAnchors
 *
 * Lets links point at <a id="..."></a>, which generated READMEs place above each heading.
 */
const htmlAnchors = () => (tree) => {
  for (const node of tree.children.flatMap((child) => [child, ...(child.children ?? [])])) {
    const id = node.type === "html" && /^<a id="([^"]+)">/.exec(node.value)?.[1];
    if (id) node.data = { ...node.data, id };
  }
};

/**
 * ### Remark Config
 *
 * Lints and formats GitHub Flavored Markdown.
 */
const config = {
  settings: {
    bullet: "-",
    // An underscore cannot close before a Korean particle, as in "*강조*와".
    emphasis: "*",
    fences: true,
    handlers: { text },
    rule: "-",
  },
  plugins: [
    remarkFrontmatter,
    // Align table columns by display width, so that Korean text lines up.
    [remarkGfm, { stringLength: stringWidth }],
    remarkPresetLintRecommended,
    htmlAnchors,
    // Citations such as [FLOW-3] and [1] are not links.
    [remarkLintNoUndefinedReferences, ["warn", { allow: [/^(?:[A-Z]+-)?\d+$/i] }]],
    // Check local files and headings only, which also works outside a Git repository.
    [remarkValidateLinks, { repository: false }],
  ],
};

export default config;
