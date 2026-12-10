export function pageHead(title: string, description: string, canonicalPath?: string) {
  return { meta: [
    { title: `${title} | Collin AI Marketing Academy` }, { name: 'description', content: description },
    { property: 'og:title', content: `${title} | Collin AI Marketing Academy` }, { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ], ...(canonicalPath ? { links: [{ rel: 'canonical', href: `https://www.ccone.app${canonicalPath}` }] } : {}) };
}
