/**
 * Copyright 2026 Taeyoon Lee. All rights reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ast, defineRule, registerDiagnostic } from "@biomejs/runtime/plugin";

/**
 * ### License Header
 *
 * The exact comment that opens every source file. Only the year varies.
 */
const LICENSE_HEADER =
  /^\/\*\*\n \* Copyright \d{4}(?:-\d{4})? Taeyoon Lee\. All rights reserved\.\n \*\n \* This source code is licensed under the MIT license found in the\n \* LICENSE file in the root directory of this source tree\.\n \*\/$/;

/**
 * ### useLicenseHeader
 *
 * Requires the license header as the first comment of a file, after any shebang.
 */
export const useLicenseHeader = defineRule({
  query: ast("JS_MODULE", "JS_SCRIPT", "TS_DECLARATION_MODULE"),
  run(root) {
    // The shebang is a token of its own, so the header belongs to the element after it.
    const first = root
      .childrenWithTokens()
      .find((element) => element.kind !== "JS_SHEBANG" && element.leadingTrivia().length + element.text.length > 0);
    const comment = first?.leadingTrivia().find((piece) => piece.text.startsWith("/"));
    if (comment && LICENSE_HEADER.test(comment.text.replaceAll("\r\n", "\n"))) return;
    registerDiagnostic(
      comment ?? root,
      "error",
      "Start the file with the license header: Copyright <year> Taeyoon Lee. All rights reserved.",
    );
  },
});
