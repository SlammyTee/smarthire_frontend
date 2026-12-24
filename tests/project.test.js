
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);

const packageJson = JSON.parse(
  fs.readFileSync(path.join(projectRoot, "package.json"), "utf8")
);

// Test 1: Confirm that the project has a valid package name.
test("Project should have a package name", () => {
  assert.ok(packageJson.name, "Package name is missing");
});

// Test 2: Confirm that Next.js is installed.
test("Next.js should be installed", () => {
  const dependencies = {
    ...packageJson.dependencies,
    ...packageJson.devDependencies,
  };

  assert.ok(dependencies.next, "Next.js dependency is missing");
});

// Test 3: Confirm that a build script exists.
test("Project should have a build script", () => {
  assert.ok(
    packageJson.scripts?.build,
    "Build script is missing from package.json"
  );
});

// Test 4: Confirm that the application folder exists.
test("Application folder should exist", () => {
  assert.ok(
    fs.existsSync(path.join(projectRoot, "app")),
    "App directory was not found"
  );
});

// Test 5: Confirm that the components folder exists.
test("Components folder should exist", () => {
  assert.ok(
    fs.existsSync(path.join(projectRoot, "components")),
    "Components directory was not found"
  );
});
