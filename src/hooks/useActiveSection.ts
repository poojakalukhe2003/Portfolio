import { useEffect, useState } from 'react'

const DEFAULT_ID = 'hero'

export function useActiveSection(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState(DEFAULT_ID)

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-72px 0px -55% 0px', threshold: [0.08, 0.2, 0.35, 0.5] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}
