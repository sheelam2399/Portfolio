import { useEffect, useRef } from 'react'
import lottie from 'lottie-web'

const lottieApi = lottie?.default ?? lottie

export default function LottieAnim({
  animationData,
  className = '',
  loop = true,
  style,
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current || !animationData || !lottieApi?.loadAnimation) {
      return undefined
    }

    const animation = lottieApi.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop,
      autoplay: true,
      animationData,
    })

    return () => {
      animation.destroy()
    }
  }, [animationData, loop])

  return <div ref={containerRef} className={className} style={style} />
}
