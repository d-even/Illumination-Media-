import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { pages, SITE_URL } from '../../data/seo'

const setMeta = (selector, attr, value) => document.querySelector(selector)?.setAttribute(attr, value)

/**
 * Keeps the page <title>, description, canonical and share preview in step with the route.
 * Copy lives in src/data/seo.js. `notFound` uses the missing-page copy.
 */
export function Seo({ notFound = false }) {
  const { pathname } = useLocation()
  const { title, description } = (!notFound && pages[pathname]) || pages.notFound
  const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`

  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('link[rel="canonical"]', 'href', url)
  }, [title, description, url])
  return null
}
