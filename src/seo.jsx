import React from 'react';
import { Helmet } from 'react-helmet';

/**
 * <SEO /> component can be placed at top of each page to
 * set title/description/og tags dynamically.
 *
 * Usage example:
 *  <SEO title="Services - Landmine Soft" description="Professional software development services." />
 */
export default function SEO({ title, description, image, url }) {
  const metaTitle = title ? `${title} | Landmine Soft` : 'Landmine Soft';
  const metaDesc = description || 'Enterprise-grade software solutions and consulting.';
  return (
    <Helmet>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDesc} />
      {image && <meta property="og:image" content={image} />}
      {url && <meta property="og:url" content={url} />}
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}
