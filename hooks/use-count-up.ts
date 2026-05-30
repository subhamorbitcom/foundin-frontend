'use client'

import { useEffect, useRef } from 'react'
import { useMotionValue, useSpring, useTransform, MotionValue } from 'framer-motion'

export function useCountUp(target: number, duration: number = 1.2): MotionValue<number> {
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { duration: duration * 1000, bounce: 0 })

  useEffect(() => {
    motionVal.set(target)
  }, [target, motionVal])

  return spring
}
