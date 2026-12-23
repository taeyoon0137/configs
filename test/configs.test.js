/**
 * Copyright 2026 Taeyoon Lee. All rights reserved.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { cp, mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const header = (await readFile(import.meta.filename, "utf8")).split("\n\n")[0];

/**
 * ### run
 *
 * @param command - A tool in the root node_modules, or any command on the PATH.
 * @returns The exit code and the combined output.
 */
function run(command, args, { input = "", ...options } = {}) {
  const env = { ...process.env, ...options.env, PATH: `${root}/node_modules/.bin:${process.env.PATH}` };
  return new Promise((resolve) => {
    const child = execFile(command, args, { cwd: root, ...options, env }, (error, stdout, stderr) =>
      resolve({ code: error ? (error.code ?? 1) : 0, output: stdout + stderr }),
    );
    child.stdin.end(input);
  });
}

let consumer;

before(async () => {
  // A project outside this repository that installed the packed package.
  consumer = await mkdtemp(path.join(tmpdir(), "configs-"));
  const installed = path.join(consumer, "node_modules/@taeyoon0137/configs");
  await mkdir(installed, { recursive: true });
  for (const name of await readdir(path.join(root, "node_modules"))) {
    if (!name.startsWith(".")) {
      await symlink(path.join(root, "node_modules", name), path.join(consumer, "node_modules", name));
    }
  }
  const packed = await run("npm", ["pack", "--ignore-scripts", "--silent", "--pack-destination", consumer]);
  assert.equal(packed.code, 0, packed.output);
  const tarball = (await readdir(consumer)).find((name) => name.endsWith(".tgz"));
  await run("tar", ["-xzf", path.join(consumer, tarball), "-C", installed, "--strip-components=1"]);
  await cp(path.join(root, "test/fixtures"), consumer, { recursive: true });
  await writeFile(path.join(consumer, "package.json"), '{ "type": "module" }\n');
  await writeFile(path.join(consumer, ".gitignore"), "node_modules\n");
});

after(() => rm(consumer, { recursive: true, force: true }));

describe("biome", { concurrency: true }, () => {
  let count = 0;
  const lint = async (source, config = "biome.json") => {
    const file = `case-${count++}.tsx`;
    await writeFile(path.join(consumer, file), source);
    return run("biome", ["lint", `--config-path=${config}`, "--error-on-warnings", file], { cwd: consumer });
  };

  test("sorts imports in the documented order", async () => {
    const source = await readFile(path.join(consumer, "imports.input.tsx"), "utf8");
    const { output } = await run("biome", ["check", "--write", "--stdin-file-path=imports.tsx"], {
      cwd: consumer,
      input: source,
    });
    assert.equal(output, await readFile(path.join(consumer, "imports.expected.tsx"), "utf8"));
  });

  test("requires the license header", async () => {
    const code = "export const a = 1;\n";
    for (const source of [`${header}\n\n${code}`, `#!/usr/bin/env node\n${header}\n\n${code}`, `${header}\n`]) {
      const { code: exit, output } = await lint(source);
      assert.equal(exit, 0, output);
    }
    for (const source of [code, `/** Something else. */\n${code}`, `${code}\n${header}\n`]) {
      assert.match((await lint(source)).output, /license header/, source);
    }
  });

  test("requires a heading in doc comments", async () => {
    const good = [
      "/**\n * ### a\n *\n * Text.\n */\nexport const a = 1;",
      "/** ### a */\nexport const a = 1;",
      "// plain\nexport const a = 1;",
      "/** @type {number} */\nexport const a = 1;",
    ];
    const bad = [
      "/**\n * Text.\n */\nexport const a = 1;",
      "export class A {\n  /** Text. */\n  b = 1;\n}",
      "export interface A {\n  /** Text. */\n  b: number;\n}",
    ];
    for (const source of good) {
      const { code, output } = await lint(`${header}\n\n${source}\n`);
      assert.equal(code, 0, output);
    }
    for (const source of bad) {
      assert.match((await lint(`${header}\n\n${source}\n`)).output, /### Name/, source);
    }
  });

  test("loads the React and React Native configs", async () => {
    const source = `${header}\n\nimport { useState } from "react";\n\nexport function A(props: { on: boolean }) {\n  if (props.on) useState(0);\n  return null;\n}\n`;
    for (const config of ["biome.react.json", "biome.react-native.json"]) {
      assert.match((await lint(source, config)).output, /useHookAtTopLevel/);
    }
  });
});

describe("commitlint", { concurrency: true }, () => {
  const lint = (message, { branch = "feat/session-replay", config = "commitlint.config.js" } = {}) =>
    run("commitlint", ["--config", config], {
      cwd: consumer,
      input: message,
      env: { GITHUB_ACTIONS: "true", GITHUB_HEAD_REF: branch },
    });
  const conventional = { config: "commitlint.conventional.js" };
  const cases = [
    [true, "Feat: Add session replay"],
    [true, "Chore(deps): Bump the tools\n\nA body."],
    [true, "Task(I.1.1): Verify the baseline"],
    [true, "Feat: Add x\n\nCo-authored-by: github-actions[bot] <bot@example.com>"],
    [true, "Chore: Version packages", { branch: "changeset-release/develop" }],
    [true, "feat(core): add session replay", conventional],
    [false, "feat: Add session replay"],
    [false, "Feat: add session replay"],
    [false, "Feat: 세션 다시 보기 추가"],
    [false, "Feat: Add x\n\nCo-Authored-By: Someone <a@example.com>"],
    [false, "Feat: Add x\n\n🤖 Generated with a tool"],
    [false, "Feat: Add session replay", { branch: "feature/replay" }],
    [false, "Feat: Add session replay", conventional],
  ];
  for (const [valid, message, options] of cases) {
    test(`${valid ? "accepts" : "rejects"} ${JSON.stringify(message)} ${JSON.stringify(options ?? {})}`, async () => {
      const { code, output } = await lint(message, options);
      assert.equal(code === 0, valid, output);
    });
  }
});

describe("remark", { concurrency: true }, () => {
  test("formats Korean Markdown and settles", async () => {
    const format = (input) => run("remark", ["--quiet", "--frail"], { cwd: consumer, input });
    const once = await format(await readFile(path.join(consumer, "document.input.md"), "utf8"));
    assert.equal(once.output, await readFile(path.join(consumer, "document.expected.md"), "utf8"));
    assert.equal((await format(once.output)).output, once.output);
  });
});

describe("tsconfig", { concurrency: true }, () => {
  for (const name of ["base", "node", "react", "react-native"]) {
    test(`${name} is accepted by the compiler`, async () => {
      const project = `tsconfig.${name}.json`;
      const { code, output } = await run("tsc", ["--noEmit", "--project", project], { cwd: consumer });
      assert.equal(code, 0, output);
    });
  }
});

test("the package ships every file it exports", async () => {
  const installed = path.join(consumer, "node_modules/@taeyoon0137/configs");
  const { exports } = JSON.parse(await readFile(path.join(installed, "package.json"), "utf8"));
  for (const target of Object.values(exports)) await readFile(path.join(installed, target));
});
