import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { makeServer } from "../scripts/serve.mjs";

const server = makeServer();
let origin;
before(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise((resolve) => server.close(resolve)));

test("production landing page serves the verified business details and valid local assets", async () => {
  const response = await fetch(origin);
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const fact of [
    "Siwalankerto",
    "118coffeeclub",
    "Chat118coffee",
    "10.00–22.00 WIB",
    'lang="id"',
  ])
    assert.ok(html.includes(fact), `Missing ${fact}`);
  const links = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)]
    .map((match) => match[1])
    .filter((url) => url.startsWith("/") && !url.startsWith("//"));
  assert.ok(links.length > 5);
  for (const path of new Set(links))
    assert.equal(
      (await fetch(origin + path.replaceAll("&amp;", "&"))).status,
      200,
      path,
    );
  for (const match of html.matchAll(/<a\s([^>]+)>/g)) {
    if (match[1].includes('target="_blank"'))
      assert.ok(match[1].includes('rel="noopener noreferrer"'));
  }
  const manifest = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url)),
  );
  assert.ok(manifest.dependencies.next, "Must be a real Next.js project");
});

test("preview handles missing pages, malformed URLs, and unsupported methods", async () => {
  assert.equal((await fetch(origin + "/not-a-page/")).status, 404);
  assert.equal((await fetch(origin + "/%ZZ")).status, 400);
  assert.equal((await fetch(origin, { method: "POST" })).status, 405);
  const response = await fetch(origin + "/icon.svg", { method: "HEAD" });
  assert.equal(response.status, 200);
  assert.ok(response.headers.get("content-type").includes("image/svg+xml"));
  assert.equal(await response.text(), "");
});
