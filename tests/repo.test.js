// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
test("repo files, SPDX, author, motto, signature and trilingual markers", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const readme = fs.readFileSync("README.md", "utf8");
  assert.ok(html.includes("SPDX-License-Identifier: AGPL-3.0-or-later"));
  assert.ok((html + readme).includes("Pedro Sordo Martínez"));
  assert.ok(readme.includes("https://amurlaniakea.github.io/Pharmacokinetics-Compartment-Lab/"));
  assert.ok(html.includes("https://github.com/amurlaniakea/Pharmacokinetics-Compartment-Lab"));
  assert.ok(html.includes("«Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»"));
  assert.ok(html.includes("MagoPredator") && html.includes("SPAIN"));
});
