import React from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import OriginalContent from '@theme-original/BlogPostItem/Content';
import months from '@generated/instagram-photos/default/months.json';
import BlogPhotoCarousel from '@site/src/components/BlogPhotoCarousel';

export default function BlogPostContent(props) {
  const {isBlogPostPage, metadata} = useBlogPost();
  const month = metadata.source.match(/\/(\d{4}-\d{2})-\d{2}-monthly_report\.mdx?$/i)?.[1];
  const albums = isBlogPostPage && months[month];

  return (
    <>
      <OriginalContent {...props} />
      {albums && <BlogPhotoCarousel key={month} albums={albums} />}
    </>
  );
}
