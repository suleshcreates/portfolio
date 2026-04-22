'use client'

import { Suspense, lazy, useRef, useState, useEffect } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)

  // Use Intersection Observer to only render when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Once loaded, keep it loaded to avoid re-initialization
          if (!hasLoaded) setHasLoaded(true)
        } else {
          setIsVisible(false)
        }
      },
      { threshold: 0.1, rootMargin: '100px' }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [hasLoaded])

  return (
    <div ref={containerRef} className={className}>
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <span className="loader"></span>
          </div>
        }
      >
        {/* Only render Spline when visible or already loaded */}
        {(isVisible || hasLoaded) && (
          <Spline
            scene={scene}
            className={className}
            style={{
              visibility: isVisible ? 'visible' : 'hidden',
              // Pause animations when not visible by reducing update frequency
            }}
          />
        )}
      </Suspense>
    </div>
  )
}

