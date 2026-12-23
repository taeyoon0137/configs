/**
 * Copyright 2026 Taeyoon Lee. All rights reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ast, defineRule, registerDiagnostic } from "@biomejs/runtime/plugin";

/**
 * ### useDocHeading
 *
 * Requires the doc comment of a declaration or member to open with a "### Name" heading.
 * Declarations without a doc comment are left alone.
 */
export const useDocHeading = defineRule({
  query: ast("JS_MODULE_ITEM_LIST", "JS_CLASS_MEMBER_LIST", "TS_TYPE_MEMBER_LIST"),
  run(list) {
    for (const item of list.children()) {
      const comment = item
        .leadingTrivia()
        .filter((piece) => piece.text.startsWith("/**"))
        .at(-1);
      if (!comment) continue;
      const opening = comment.text.replace(/^\/\*\*[\s*]*/, "");
      // The license header and tag-only comments such as "@type" document no name.
      if (/^(?:### \S|Copyright |@|\/)/.test(opening)) continue;
      registerDiagnostic(comment, "error", 'Open the doc comment with a "### Name" heading.');
    }
  },
});
