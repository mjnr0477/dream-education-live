"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const main = fs.readFileSync(path.join(root, "public", "app.js"), "utf8");
const server = fs.readFileSync(path.join(root, "server.js"), "utf8");
const provider = fs.readFileSync(path.join(root, "public", "code-generator", "code-provider.js"), "utf8");
const app = fs.readFileSync(path.join(root, "public", "code-generator", "app.js"), "utf8");
const html = fs.readFileSync(path.join(root, "public", "code-generator", "index.html"), "utf8");

// The Connect primary button must enter the role-neutral directory.
assert.match(main, /currentTitle\.trim\(\)\.toLowerCase\(\) === "stay connected\."[\s\S]{0,500}DreamEducationConnections\.open\(\)/,
  "Connect primary action must open General Connections for every account role.");
assert.doesNotMatch(main, /currentTitle\.trim\(\)\.toLowerCase\(\) === "stay connected\."[\s\S]{0,500}openTeacherConnections\(\)/,
  "Connect primary action must not route all roles into teacher-only connections.");
for (const title of ["Learners", "Teachers", "Parents & schools"]) {
  const start = main.indexOf('title: "' + title + '"');
  const end = main.indexOf("},", start);
  const card = main.slice(start, end);
  assert.match(card, /action: "general-connections"/, title + " card must open the general directory.");
}

// The server remains the authority: ownership is resolved from a verified token.
const routeStart = server.indexOf('app.get("/api/code-generator/access"');
const routeEnd = server.indexOf('app.post("/api/code-generator"', routeStart);
assert.notEqual(routeStart, -1, "A verified Code Generator access endpoint must exist.");
assert.ok(routeEnd > routeStart, "Verified access endpoint must appear before generation.");
const route = server.slice(routeStart, routeEnd);
assert.match(route, /getAuthenticatedAccount\(req\)/);
assert.match(route, /auth\.account\.owner_account !== true/);
assert.match(route, /Cache-Control.*no-store/);
assert.match(server, /app\.post\(["']\/api\/code-generator["'][\s\S]{0,600}auth\.account\.owner_account !== true/,
  "Generation endpoint must continue requiring verified owner authority.");

// The provider refreshes rotating Supabase tokens and retries one unauthorized request.
assert.match(provider, /\/api\/auth\/refresh/);
assert.match(provider, /refresh_token/);
assert.match(provider, /latestRefreshToken/);
assert.match(provider, /response\.status === 401/);
assert.match(provider, /verifyOwnerAccess\(\)/);
assert.match(provider, /\/api\/code-generator\/access/);
assert.doesNotMatch(provider, /dream_code_generator_owner_password/);

// A local browser password is no longer presented as owner identity.
assert.doesNotMatch(app, /dream_code_generator_owner_password|unlockForm|passwordInput|SESSION_UNLOCKED/);
assert.match(app, /checkOwnerAccess\(\)/);
assert.match(app, /DreamCodeProvider\.verifyOwnerAccess/);
assert.match(html, /verified Dream Education sign-in/);
assert.doesNotMatch(html, /Enter owner password|unlock-form|password-input/);

console.log("Dream Education Connect and Code Generator authentication smoke test passed.");
