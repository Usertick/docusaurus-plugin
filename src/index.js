// Usertick for Docusaurus: adds the site's Usertick file, https://cdn.usertick.com/s/<site ID>.js, to the head of every
// page, as the install code does. The widget follows Docusaurus's page changes by itself, so nothing else is needed;
// which surveys show, and where (such as "Was this page helpful?" next to `.pagination-nav`), is set in Usertick.

const ID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const BARE = new RegExp(`^${ID}$`);
const IN_CODE = new RegExp(`https://cdn\\.usertick\\.com/s/(${ID})\\.js`);

/** The site ID in lower case from a bare ID or the pasted install code, or "" (the WordPress and Framer plugins' rule). */
function parseSiteId(input) {
  if (typeof input !== "string") return "";
  const value = input.trim().toLowerCase();
  if (BARE.test(value)) return value;
  return IN_CODE.exec(value)?.[1] ?? "";
}

/** @param {unknown} _context @param {{ siteId: string }} options */
export default function pluginUsertick(_context, options) {
  return {
    name: "docusaurus-plugin-usertick",
    injectHtmlTags() {
      return {
        headTags: [{ tagName: "script", attributes: { async: true, src: `https://cdn.usertick.com/s/${options.siteId}.js` } }],
      };
    },
  };
}

/** Docusaurus checks the options when the site loads: the site ID is required and is kept in lower case. */
export function validateOptions({ options }) {
  const siteId = parseSiteId(options?.siteId);
  if (!siteId) {
    throw new Error(
      "@usertick/docusaurus-plugin needs your site ID: in Usertick, go to Settings, then Sites, open the site and copy the ID from its install code, such as 123e4567-e89b-42d3-a456-426614174000.",
    );
  }
  return { ...options, siteId };
}
