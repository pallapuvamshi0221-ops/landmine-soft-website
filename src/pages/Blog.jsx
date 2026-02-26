import React, { useEffect, useState } from 'react';
import SEO from '../seo';

// placeholder fetch function - replace with real CMS API call
async function fetchPosts() {
  // Example using Contentful / Sanity / etc.
  // const response = await fetch("https://cdn.contentful.com/spaces/SPACE_ID/environments/master/entries?access_token=YOUR_TOKEN&content_type=blogPost");
  // const data = await response.json();
  // return data.items;
  return [
    { id: 1, title: 'Introducing Our New Platform', excerpt: 'Learn about the features of our latest release and how it helps enterprise customers.', slug: 'new-platform' },
    { id: 2, title: 'How We Ensure Security', excerpt: 'Security is baked into everything we build. Here’s our approach.', slug: 'security-approach' },
  ];
}

export default function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts().then(setPosts);
  }, []);

  return (
    <div className="bg-white text-gray-900">
      <SEO title="Blog" description="Insights, articles, and updates from Landmine Soft." />
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Blog &amp; Insights</h1>
          <p className="text-xl text-blue-100">Thoughts on technology, security, and enterprise software.</p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.id} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
              <h2 className="text-2xl font-bold mb-2">
                <a href={`/blog/${post.slug}`} className="text-blue-600 hover:underline">
                  {post.title}
                </a>
              </h2>
              <p className="text-gray-600">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
