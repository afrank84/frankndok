import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

const parentLinkStyle = {color: 'inherit', fontWeight: 'bold'};

function PageList({items}) {
  return (
    <ul>
      {items.map(({title, href, children}) => (
        <li key={href ?? title}>
          {href ? (
            <Link to={href} style={children?.length ? parentLinkStyle : undefined}>
              {title}
            </Link>
          ) : <strong>{title}</strong>}
          {children?.length > 0 && <PageList items={children} />}
        </li>
      ))}
    </ul>
  );
}

export default function PageIndex({pageIndex}) {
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
        <PageList items={pageIndex.docs} />

        <Heading as="h2" id="blog-posts">Blog posts</Heading>
        <PageList items={pageIndex.posts} />

        <Heading as="h2" id="other-pages">Other pages</Heading>
        <PageList items={pageIndex.pages} />
      </main>
    </Layout>
  );
}
