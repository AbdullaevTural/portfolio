import type { Ref } from 'vue'

/** Drift (s) beyond which the follower jumps to the leader. About one frame at 24fps. */
const SNAP_DRIFT = 1 / 24
/** Above this, the jump is a loop seam and must not wait for the snap cooldown. */
const SEAM_DRIFT = 0.08
const SNAP_COOLDOWN_MS = 250
const SEEK_TIMEOUT_MS = 400
/** HTMLMediaElement.HAVE_FUTURE_DATA — numeric so the module can load during SSR. */
const READY = 3

/** Signed follower−leader offset, shortest way around the loop seam. */
export function loopDrift(followerTime: number, leaderTime: number, duration: number): number {
  const raw = followerTime - leaderTime
  if (!Number.isFinite(duration) || duration <= 0) return raw
  if (raw > duration / 2) return raw - duration
  if (raw < -duration / 2) return raw + duration
  return raw
}

function whenReady(video: HTMLVideoElement) {
  if (video.readyState >= READY) return Promise.resolve()
  return new Promise<void>((resolve) => {
    video.addEventListener('canplay', () => resolve(), { once: true })
  })
}

function seekTo(video: HTMLVideoElement, time: number) {
  if (Math.abs(video.currentTime - time) < 0.02) return Promise.resolve()
  return new Promise<void>((resolve) => {
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      window.clearTimeout(timer)
      video.removeEventListener('seeked', finish)
      resolve()
    }
    const timer = window.setTimeout(finish, SEEK_TIMEOUT_MS)
    video.addEventListener('seeked', finish)
    try {
      video.currentTime = time
    } catch {
      finish()
    }
  })
}

/**
 * Plays two equal-length looping videos as one picture.
 * Neither starts until both can play, both stay at playbackRate 1,
 * and if one pauses the other pauses too. Small drift is removed by
 * seeking the follower onto the leader — never by changing its speed.
 */
export function useVideoSync(
  leader: Ref<HTMLVideoElement | null>,
  follower: Ref<HTMLVideoElement | null>,
) {
  let active = false
  let generation = 0
  let aligning = false
  let blocked = false
  let primed = false
  let resuming = false
  let snapCooldown = 0
  let frameCallbackId: number | null = null
  let frameMode: 'video' | 'raf' | null = null
  let detach = () => {}

  const pair = () => {
    const l = leader.value
    const f = follower.value
    if (!l || !f) return null
    return { l, f }
  }

  const cancelFrame = () => {
    const l = leader.value
    if (frameCallbackId === null) return
    if (frameMode === 'video' && l && 'cancelVideoFrameCallback' in l) {
      l.cancelVideoFrameCallback(frameCallbackId)
    } else if (frameMode === 'raf') {
      cancelAnimationFrame(frameCallbackId)
    }
    frameCallbackId = null
    frameMode = null
  }

  const correct = () => {
    const videos = pair()
    if (!videos || !active || aligning || blocked) return
    const { l, f } = videos
    if (l.playbackRate !== 1) l.playbackRate = 1
    if (f.playbackRate !== 1) f.playbackRate = 1
    if (l.seeking || f.seeking) return
    if (!(l.duration > 0)) return

    if (l.paused !== f.paused) {
      if (!primed) return
      aligning = true
      if (!l.paused) l.pause()
      if (!f.paused) f.pause()
      aligning = false
      if (l.readyState >= READY && f.readyState >= READY) void resumeTogether(generation)
      return
    }
    if (l.paused) return

    const drift = Math.abs(loopDrift(f.currentTime, l.currentTime, l.duration))
    if (drift <= SNAP_DRIFT) return
    const now = performance.now()
    const seam = drift >= SEAM_DRIFT
    if (!seam && now < snapCooldown) return
    if (!seam) snapCooldown = now + SNAP_COOLDOWN_MS
    f.currentTime = l.currentTime
  }

  const scheduleFrame = () => {
    if (!active || frameCallbackId !== null) return
    const l = leader.value
    if (!l) return
    if ('requestVideoFrameCallback' in l) {
      frameMode = 'video'
      frameCallbackId = l.requestVideoFrameCallback(() => {
        frameCallbackId = null
        correct()
        scheduleFrame()
      })
      return
    }
    frameMode = 'raf'
    frameCallbackId = requestAnimationFrame(() => {
      frameCallbackId = null
      correct()
      if (active && leader.value && !leader.value.paused) scheduleFrame()
    })
  }

  const playTogether = async (l: HTMLVideoElement, f: HTMLVideoElement, token: number) => {
    if (!active || token !== generation) return
    aligning = true
    l.playbackRate = 1
    f.playbackRate = 1
    try {
      await Promise.all([l.play(), f.play()])
    } catch (error: unknown) {
      if (token !== generation) return
      blocked = true
      l.pause()
      f.pause()
      console.warn('[useVideoSync] play() was rejected', error)
    } finally {
      if (token === generation) aligning = false
    }
  }

  const resumeTogether = async (token: number) => {
    const videos = pair()
    if (!videos || resuming || !active || token !== generation || blocked) return
    const { l, f } = videos
    if (l.readyState < READY || f.readyState < READY) return
    resuming = true
    aligning = true
    try {
      await seekTo(f, l.currentTime)
    } finally {
      if (token === generation) aligning = false
    }
    await playTogether(l, f, token)
    resuming = false
    scheduleFrame()
  }

  const attach = (l: HTMLVideoElement, f: HTMLVideoElement, token: number) => {
    const onPause = (event: Event) => {
      if (!active || aligning || blocked || token !== generation) return
      const other = event.currentTarget === l ? f : l
      if (other.paused) return
      aligning = true
      other.pause()
      aligning = false
    }
    const onCanPlay = () => {
      if (!primed || aligning || blocked) return
      const videos = pair()
      if (!videos) return
      const { l: lead, f: follow } = videos
      if (!lead.paused || !follow.paused) return
      if (lead.readyState < READY || follow.readyState < READY) return
      void resumeTogether(token)
    }
    const onPlaying = () => {
      const videos = pair()
      if (!videos) return
      if (!videos.l.paused && !videos.f.paused) primed = true
    }

    const bindings = [
      [l, 'pause', onPause],
      [f, 'pause', onPause],
      [l, 'canplay', onCanPlay],
      [f, 'canplay', onCanPlay],
      [l, 'playing', onPlaying],
      [f, 'playing', onPlaying],
    ] as const
    for (const [el, type, handler] of bindings) el.addEventListener(type, handler)
    detach = () => {
      for (const [el, type, handler] of bindings) el.removeEventListener(type, handler)
      detach = () => {}
    }
  }

  const start = () => {
    const videos = pair()
    if (active || !videos) return
    const { l, f } = videos
    active = true
    blocked = false
    primed = false
    resuming = false
    snapCooldown = 0
    const token = ++generation
    l.playbackRate = 1
    f.playbackRate = 1
    attach(l, f, token)

    void (async () => {
      await Promise.all([whenReady(l), whenReady(f)])
      if (!active || token !== generation) return
      aligning = true
      try {
        await Promise.all([seekTo(l, 0), seekTo(f, 0)])
      } finally {
        if (token === generation) aligning = false
      }
      if (!active || token !== generation) return
      await playTogether(l, f, token)
      if (!active || token !== generation || blocked) return
      primed = !l.paused && !f.paused
      scheduleFrame()
    })()
  }

  const stop = () => {
    active = false
    generation += 1
    primed = false
    resuming = false
    detach()
    cancelFrame()
    const videos = pair()
    if (!videos) return
    videos.l.pause()
    videos.f.pause()
  }

  return { start, stop }
}
