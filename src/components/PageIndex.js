import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

function CategoryHeading({level, title, href}) {
  return (
    <Heading as={`h${level}`} className="margin-bottom--sm">
      {href ? <Link to={href} style={{color: 'inherit'}}>{title}</Link> : title}
    </Heading>
  );
}

function PageList({items, categoryLevel = 4}) {
  return (
    <ul>
      {items.map(({title, href, children}) => children?.length ? (
        <li key={href ?? title} className="margin-top--md" style={{listStyleType: 'none'}}>
          <CategoryHeading level={categoryLevel} title={title} href={href} />
          <PageList items={children} categoryLevel={Math.min(categoryLevel + 1, 6)} />
        </li>
      ) : (
        <li key={href ?? title}>
          {href ? <Link to={href}>{title}</Link> : title}
        </li>
      ))}
    </ul>
  );
}

export default function PageIndex({pageIndex}) {
  const standaloneDocs = pageIndex.docs.filter(({children}) => !children?.length);
  const categories = pageIndex.docs.filter(({children}) => children?.length);

  return (
    <Layout title="Page Index" description="Browse the documentation, blog posts, and pages on Frank-n-Dok.">
      <main className="container margin-vert--lg">
        <Heading as="h1">Page Index</Heading>
        <nav aria-label="Page index sections">
          <ul>
            <li><a href="#documentation">Documentation</a></li>
            <li><a href="#blog-posts">Blog posts</a></li>
            <li><a href="#other-pages">Other pages</a></li>
          </ul>
        </nav>

        <Heading as="h2" id="documentation">Documentation</Heading>
        {standaloneDocs.length > 0 && <PageList items={standaloneDocs} />}
        {categories.map(({title, href, children}) => (
          <section key={href ?? title} className="margin-vert--lg">
            <CategoryHeading level={3} title={title} href={href} />
            <PageList items={children} />
          </section>
        ))}

        <Heading as="h2" id="blog-posts">Blog posts</Heading>
        <PageList items={pageIndex.posts} />

        <Heading as="h2" id="other-pages">Other pages</Heading>
        <PageList items={pageIndex.pages} />
      </main>
    </Layout>
  );
}
