/**
 * Copyright 2026 Taeyoon Lee. All rights reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import conventional from "./conventional.js";

/**
 * ### Commitlint Config
 *
 * Capitalized types and subjects, as in "Feat: Add session replay".
 */
const config = {
  ...conventional,
  rules: {
    ...conventional.rules,
    "subject-capitalized": [2, "always"],
    "subject-case": [0],
    "type-case": [0],
    "type-enum": [2, "always", ["Feat", "Fix", "Refactor", "Test", "Docs", "Chore", "Task"]],
  },
};

export default config;
