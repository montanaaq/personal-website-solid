import type { Component } from 'solid-js'

import { isSnowSeason } from '@/shared/helpers/snowfall'
import { SnowfallCanvas } from 'react-snowfall/lib/SnowfallCanvas.js'
import { createSignal, onSettled, Show } from 'solid-js'

import styles from './Snowfall.module.css'

const SnowCanvas: Component = () => {
  let canvas: HTMLCanvasElement | undefined

  onSettled(() => {
    if (!canvas) return
    const element = canvas
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let snowfall: SnowfallCanvas | undefined

    const resize = () => {
      element.width = element.offsetWidth
      element.height = element.offsetHeight
    }
    const updateMotion = () => {
      snowfall?.pause()
      snowfall = undefined
      element.getContext('2d')?.clearRect(0, 0, element.width, element.height)
      if (reducedMotion.matches) return

      snowfall = new SnowfallCanvas(element, {
        snowflakeCount: 150,
        radius: [1, 3],
        color: '#dee4fd',
        speed: [1, 1.5],
        wind: [-0.5, 0]
      })
    }

    resize()
    updateMotion()
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    reducedMotion.addEventListener('change', updateMotion)

    return () => {
      snowfall?.pause()
      observer.disconnect()
      reducedMotion.removeEventListener('change', updateMotion)
    }
  })

  return <canvas class={styles.snowfall} aria-hidden="true" ref={element => (canvas = element)} />
}

const Snowfall: Component = () => {
  const [inSeason, setInSeason] = createSignal(isSnowSeason(new Date()))

  onSettled(() => {
    let timer: ReturnType<typeof setTimeout>
    const checkSeason = () => {
      const now = new Date()
      setInSeason(isSnowSeason(now))
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = setTimeout(checkSeason, midnight.getTime() - now.getTime())
    }
    checkSeason()
    return () => clearTimeout(timer)
  })

  return (
    <Show when={inSeason()}>
      <SnowCanvas />
    </Show>
  )
}

export default Snowfall
