/**
 * Copyright 2026 Taeyoon Lee. All rights reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { execFileSync } from "node:child_process";

/**
 * ### Branch Name
 *
 * A work branch is a type and a short lowercase kebab-case topic, as in "feat/session-replay".
 */
const BRANCH_NAME = /^(?:feat|fix|refactor|test|docs|chore)\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * ### Unchecked Branch
 *
 * Long-lived branches and branches that tools create. The empty name is a detached HEAD.
 */
const UNCHECKED_BRANCH = /^(?:|main|develop|changeset-release\/.+|dependabot\/.+)$/;

/**
 * ### Attribution
 *
 * Trailers and tool labels that never belong in a message. GitHub adds the bot's own trailer.
 */
const ATTRIBUTION =
  /^(?:co-authored-by:(?!.*github-actions\[bot\])|signed-off-by:|\W*generated (?:with|by) |made by ai\b)/im;

/**
 * ### Non Latin
 *
 * Letters outside the Latin script.
 */
const NON_LATIN = /(?!\p{Script=Latin})\p{Letter}/u;

/**
 * ### currentBranch
 *
 * @returns The head branch of the pull request on GitHub Actions, or the branch checked out here.
 */
function currentBranch() {
  if (process.env.GITHUB_ACTIONS) return process.env.GITHUB_HEAD_REF ?? "";
  try {
    // Outside a repository Git prints an error that is not the caller's concern.
    const stdio = ["ignore", "pipe", "ignore"];
    return execFileSync("git", ["branch", "--show-current"], { encoding: "utf8", stdio }).trim();
  } catch {
    return "";
  }
}

/**
 * ### plugin
 *
 * The commitlint rules both message styles share.
 */
const plugin = {
  rules: {
    "branch-name": () => {
      const branch = currentBranch();
      return [
        UNCHECKED_BRANCH.test(branch) || BRANCH_NAME.test(branch),
        `branch "${branch}" must look like feat/session-replay (feat, fix, refactor, test, docs or chore)`,
      ];
    },
    "english-only": ({ raw }) => [!NON_LATIN.test(raw ?? ""), "message must be written in English"],
    "no-attribution": ({ raw }) => [
      !ATTRIBUTION.test(raw ?? ""),
      "message must not carry co-author, sign-off or generated-by lines",
    ],
    "subject-capitalized": ({ subject }) => [
      !/^\p{Lowercase}/u.test(subject ?? ""),
      "subject must start with a capital letter",
    ],
  },
};

export default plugin;
