import type { MetadataRoute } from 'next'

const BASE_URL = 'https://solotask.gatowostudio.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/tasks', '/about', '/privacy', '/terms']

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.7,
  }))
}
