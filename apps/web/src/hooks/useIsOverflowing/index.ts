import type { RefObject } from 'react'
import { useEffect, useState } from 'react'

/**
 * Checks if an element is overflowing its container
 *
 * @param elementRef - React ref object pointing to the DOM element to check
 * @returns boolean indicating if the element is overflowing
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const textRef = useRef<HTMLDivElement>(null);
 *   const isOverflowing = useIsOverflowing(textRef);
 *
 *   return (
 *     <div ref={textRef} style={{ width: '100px', whiteSpace: 'nowrap' }}>
 *       This is a very long text that might overflow
 *     </div>
 *   );
 * }
 * ```
 */
function useIsOverflowing(elementRef: RefObject<HTMLElement>): boolean {
  const [
    isOverflowing,
    setIsOverflowing,
  ] = useState(false)

  useEffect(() => {
    const checkOverflow = () => {
      if (elementRef.current) {
        const element = elementRef.current
        setIsOverflowing(element.scrollWidth > element.clientWidth)
      }
    }

    // Check initially
    checkOverflow()

    // Check on window resize
    window.addEventListener('resize', checkOverflow)

    // Cleanup
    return () => window.removeEventListener('resize', checkOverflow)
  }, [
    elementRef,
  ]) // Only re-run if ref changes

  return isOverflowing
}

export { useIsOverflowing }
