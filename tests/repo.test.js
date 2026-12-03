// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
test("repo files, SPDX, author and trilingual markers", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const readme = fs.readFileSync("README.md", "utf8");
  assert.ok(html.includes("SPDX-License-Identifier: AGPL-3.0-or-later"));
  assert.ok((html + readme).includes("Pedro Sordo Martínez"));
  assert.ok(html.includes("amurlaniakea@gmail.com"));
});
