# @usertick/docusaurus-plugin

Shows your [Usertick](https://usertick.com) website surveys on every page of your Docusaurus site, such as "Was this
page helpful?" at the end of each page.

```sh
npm install @usertick/docusaurus-plugin
```

```js docusaurus.config.js
export default {
  plugins: [["@usertick/docusaurus-plugin", { siteId: "YOUR_SITE_ID" }]],
};
```

`siteId` is your site ID from Usertick, under Settings, Sites, Install code (the whole install code works too). The
plugin adds `https://cdn.usertick.com/s/<site ID>.js` to the head of every page; the widget follows Docusaurus's page
changes by itself. Which surveys show, and where, is set in Usertick: for "Was this page helpful?", see
[Ask whether each docs page helped](https://docs.usertick.com/guides/docs-page-feedback) and use `.pagination-nav` as
the element.

## Develop

```sh
npm test
```

## License

MIT
