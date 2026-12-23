/**
 * Copyright 2026 Taeyoon Lee. All rights reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * ### lint-staged Config
 *
 * Biome skips Markdown and Remark handles nothing else, so no file is written by both.
 */
const config = {
  "*": "biome check --write --error-on-warnings --no-errors-on-unmatched --files-ignore-unknown=true",
  "*.md": "remark --output --frail --quiet --silently-ignore",
};

export default config;
