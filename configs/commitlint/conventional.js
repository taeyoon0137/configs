/**
 * Copyright 2026 Taeyoon Lee. All rights reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import plugin from "./plugin.js";

/**
 * ### Commitlint Config - Conventional
 *
 * Lowercase Conventional Commits, as in "feat(core): add session replay".
 */
const config = {
  extends: ["@commitlint/config-conventional"],
  plugins: [plugin],
  rules: {
    "branch-name": [2, "always"],
    "english-only": [2, "always"],
    "no-attribution": [2, "always"],
    // Pull request bodies become squash commit bodies and are not hard-wrapped.
    "body-max-line-length": [0],
    "footer-max-line-length": [0],
  },
};

export default config;
