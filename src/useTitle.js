import { useEffect } from 'react'
import site from './content'

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.meta.title}` : site.meta.title
  }, [title])
}
