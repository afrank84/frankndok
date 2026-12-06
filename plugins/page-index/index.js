function indexSidebar(items, docsById) {
  return items.flatMap((item) => {
    if (item.type === 'doc') {
      const doc = docsById.get(item.id);
      return doc ? [{title: doc.title, href: doc.permalink}] : [];
    }

    if (item.type === 'category') {
      const children = indexSidebar(item.items, docsById);
      const href = item.link?.type === 'generated-index'
        ? item.link.permalink
        : docsById.get(item.link?.id)?.permalink;

      return href || children.length ? [{title: item.label, href, children}] : [];
    }

    return [];
  });
}

function pageTitle(page, baseUrl) {
  if (page.permalink === baseUrl) {
    return 'Home';
  }

  const slug = page.permalink.split('/').filter(Boolean).at(-1);
  return page.title || decodeURIComponent(slug)
    .replace(/[-_]/g, ' ')
    .replace(/^./, (letter) => letter.toUpperCase());
}

module.exports = function pageIndexPlugin({baseUrl}) {
  return {
    name: 'frankndok-page-index',

    async allContentLoaded({allContent, actions}) {
      const {docs, sidebars} =
        allContent['docusaurus-plugin-content-docs'].default.loadedVersions[0];
      const {blogPosts} = allContent['docusaurus-plugin-content-blog'].default;
      const pages = allContent['docusaurus-plugin-content-pages'].default;
      const docsById = new Map(docs
        .filter((doc) => !doc.unlisted)
        .map((doc) => [doc.id, doc]));

      const pageIndex = {
        docs: indexSidebar(sidebars.tutorialSidebar, docsById),
        posts: blogPosts
          .filter(({metadata}) => !metadata.unlisted)
          .map(({metadata}) => ({title: metadata.title, href: metadata.permalink})),
        pages: pages
          .filter((page) => !page.unlisted)
          .map((page) => ({
            title: pageTitle(page, baseUrl),
            href: page.permalink,
          })),
      };

      const data = await actions.createData('page-index.json', JSON.stringify(pageIndex));
      actions.addRoute({
        path: '/page-index',
        exact: true,
        component: '@site/src/components/PageIndex.js',
        modules: {pageIndex: data},
      });
    },
  };
};
