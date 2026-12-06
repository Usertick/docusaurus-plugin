import assert from "node:assert/strict";
import { test } from "node:test";
import plugin, { validateOptions } from "../src/index.js";

const ID = "123e4567-e89b-42d3-a456-426614174000";
const validate = (schema, options) => {
  const { error, value } = schema.validate(options);
  if (error) throw error;
  return value;
};

test("adds the site's Usertick file to the head of every page, async", () => {
  const instance = plugin({}, { siteId: ID });
  assert.equal(instance.name, "docusaurus-plugin-usertick");
  assert.deepEqual(instance.injectHtmlTags(), {
    headTags: [{ tagName: "script", attributes: { async: true, src: `https://cdn.usertick.com/s/${ID}.js` } }],
  });
});

test("takes the site ID in capitals or inside the pasted install code", () => {
  for (const siteId of [ID.toUpperCase(), `<script async src="https://cdn.usertick.com/s/${ID}.js"></script>`]) {
    const options = validateOptions({ options: { siteId }, validate });
    assert.equal(options.siteId, ID);
  }
});

test("refuses a missing or wrong site ID with a message that says where to find it", () => {
  for (const options of [{}, { siteId: "" }, { siteId: "usertick" }, { siteId: `https://cdn.example.com/s/${ID}.js` }]) {
    assert.throws(() => validateOptions({ options, validate }), /site ID/);
  }
});
