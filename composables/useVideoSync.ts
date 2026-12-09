import type { Ref } from 'vue'

/** Drift (s) beyond which the follower jumps straight to the leader's time. */
const HARD_SEEK_DRIFT = 0.15
/** Drift (s) under which the pair is considered in lockstep (~1 frame at 60fps). */
const SOFT_DRIFT = 1 / 60
/** Playback-rate offset used to close small drifts without a visible seek. */
const RATE_NUDGE = 0.04

/** Signed follower−leader offset, shortest way around the loop seam. */
export function loopDrift(followerTime: number, leaderTime: number, duration: number): number {
  const raw = followerTime - leaderTime
  if (!Number.isFinite(duration) || duration <= 0) return raw
  if (raw > duration / 2) return raw - duration
  if (raw < -duration / 2) return raw + duration
  return raw
}

/**
 * Keeps two looping videos of the same length frame-aligned: the leader plays
 * freely, the follower is nudged via playbackRate or re-seeked when it drifts.
 */
export function useVideoSync(
  leader: Ref<HTMLVideoElement | null>,
  follower: Ref<HTMLVideoElement | null>,
) {
  let active = false
  let frameCallbackId: number | null = null

  const correct = () => {
    const l = leader.value
    const f = follower.value
    if (!l || !f || l.paused || f.seeking || !(l.duration > 0)) return
    const drift = loopDrift(f.currentTime, l.currentTime, l.duration)
    const size = Math.abs(drift)
    if (size > HARD_SEEK_DRIFT) {
      f.currentTime = l.currentTime
      f.playbackRate = 1
    } else if (size > SOFT_DRIFT) {
      f.playbackRate = drift > 0 ? 1 - RATE_NUDGE : 1 + RATE_NUDGE
    } else {
      f.playbackRate = 1
    }
  }

  const scheduleFrame = () => {
    const l = leader.value
    if (!active || !l || !('requestVideoFrameCallback' in l)) return
    frameCallbackId = l.requestVideoFrameCallback(() => {
      correct()
      scheduleFrame()
    })
  }

  const playSafely = (video: HTMLVideoElement | null) =>
    video?.play().catch((error: unknown) => {
      // Autoplay can be refused (e.g. power saving); the poster stays visible.
      console.warn('[useVideoSync] play() was rejected', error)
    })

  const start = () => {
    const l = leader.value
    const f = follower.value
    if (active || !l || !f) return
    active = true
    f.currentTime = l.currentTime
    l.addEventListener('timeupdate', correct)
    void Promise.all([playSafely(l), playSafely(f)])
    scheduleFrame()
  }

  const stop = () => {
    active = false
    const l = leader.value
    if (l && frameCallbackId !== null && 'cancelVideoFrameCallback' in l) {
      l.cancelVideoFrameCallback(frameCallbackId)
    }
    frameCallbackId = null
    l?.removeEventListener('timeupdate', correct)
    l?.pause()
    follower.value?.pause()
  }

  return { start, stop }
}
