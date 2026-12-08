import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { loadLeanFormalModules } from "../src/app/lib/lean-formal.mjs";

const leanDir = fileURLToPath(new URL("../content/lean4-formal/", import.meta.url));
const read = (name) => fs.readFileSync(path.join(leanDir, name), "utf8");
const standardAxioms = ["propext", "Classical.choice", "Quot.sound"];

function uniqueMap(rows, key) {
  const map = new Map(rows.map((row) => [row[key], row]));
  assert.equal(map.size, rows.length, "Duplicate " + key);
  return map;
}

test("formalization metadata binds module hashes and exact axiom footprints", () => {
  const { data } = matter("---\n" + read("formalization.yaml") + "\n---\n");
  assert.equal(data.source_manifest_ref, "source_manifest.json");
  assert.equal(data.audit_output_file, "audit_axioms.txt");
  assert.equal(data.translation_notes_ref, "TRANSLATION_NOTES.md");
  const source = JSON.parse(read(data.source_manifest_ref));
  const auditText = read(data.audit_output_file);

  assert.equal(loadLeanFormalModules(leanDir).length, 15);
  assert.equal(data.lean_toolchain, source.lean_toolchain);
  assert.equal(data.bundle_sha256, source.bundle_sha256);
  assert.equal(data.audit_output_sha256, source.files[data.audit_output_file].sha256);

  const modules = uniqueMap(data.modules, "path");
  const expectedModules = Object.keys(source.files).filter((p) => p.endsWith(".lean"));
  assert.equal(modules.size, 14);
  assert.deepEqual([...modules.keys()].sort(), expectedModules.sort());
  for (const [file, entry] of modules) {
    assert.equal(entry.sha256, source.files[file].sha256, file);
    assert.equal(entry.lines, source.files[file].lines, file);
  }

  const printed = [...read("Audit.lean").matchAll(/^#print axioms\s+([\w.]+)/gm)].map((m) => m[1]);
  const auditRows = [...auditText.matchAll(/^'([^']+)' (?:depends on axioms: \[([^\]]*)\]|does not depend on any axioms)\s*$/gm)]
    .map(([, name, axioms]) => ({ name, axioms: axioms ? axioms.split(",").map((item) => item.trim()) : [] }));
  const audited = uniqueMap(auditRows, "name");
  const declared = uniqueMap([...data.audited_theorems, ...data.audited_witnesses], "name");
  assert.equal(data.audited_theorems.length, 20);
  assert.equal(data.audited_witnesses.length, 14);
  assert.equal(declared.size, 34);
  assert.deepEqual([...declared.keys()].sort(), [...audited.keys()].sort());
  assert.deepEqual([...declared.keys()].sort(), printed.sort());

  for (const [name, entry] of declared) {
    assert.ok(modules.has(entry.module), entry.module);
    const basename = name.split(".").at(-1);
    const moduleText = read(entry.module);
    assert.match(moduleText, new RegExp("^\\s*theorem\\s+" + basename + "\\b", "m"), name);
    assert.deepEqual([...entry.axioms].sort(), [...audited.get(name).axioms].sort(), name);
    assert.ok(entry.axioms.every((axiom) => standardAxioms.includes(axiom)), name);
  }

  assert.deepEqual(data.verification_summary, {
    lean_module_count: 14,
    proved_theorem_count: 20,
    executable_witness_count: 14,
    total_audited_declarations: 34,
    sorry_count: 0,
    custom_axioms: [],
    megatheorems: [],
    allowed_standard_axioms: standardAxioms,
  });
  assert.equal(data.epistemic_boundary.corpus_classification, "UNVERIFIED_PUBLIC_CORPUS");
  assert.equal(data.epistemic_boundary.biological_validation, "NOT_AVAILABLE");
  assert.match(read(data.translation_notes_ref), /Biological validation: NOT_AVAILABLE/);
});
