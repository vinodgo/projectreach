import { useEffect } from 'react'
import { trackVisit } from '../utils/api'

export default function PageWrapper({ pageName, children }) {
  useEffect(() => {
    trackVisit(pageName)
  }, [pageName])

  return <main className="flex-1">{children}</main>
}
