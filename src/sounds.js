// Простые звуки через Web Audio API — без внешних файлов
let ctx = null

function getCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    ctx = new AC()
  }
  return ctx
}

function playTone(freq, duration = 0.15, type = 'sine', volume = 0.15) {
  try {
    const c = getCtx()
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = type
    osc.frequency.value = freq
    gain.gain.value = volume
    osc.connect(gain)
    gain.connect(c.destination)
    osc.start()
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration)
    osc.stop(c.currentTime + duration)
  } catch (e) {
    // игнорируем, если браузер блокирует звук
  }
}

export function playDone() {
  playTone(660, 0.12, 'sine', 0.12)
  setTimeout(() => playTone(880, 0.14, 'sine', 0.12), 90)
}

export function playLevelUp() {
  playTone(523, 0.12, 'triangle', 0.14)
  setTimeout(() => playTone(659, 0.12, 'triangle', 0.14), 110)
  setTimeout(() => playTone(784, 0.12, 'triangle', 0.14), 220)
  setTimeout(() => playTone(1046, 0.2, 'triangle', 0.14), 330)
}

export function playFail() {
  playTone(220, 0.18, 'sawtooth', 0.1)
  setTimeout(() => playTone(165, 0.22, 'sawtooth', 0.1), 120)
}

export function playAchievement() {
  playTone(880, 0.1, 'square', 0.08)
  setTimeout(() => playTone(1175, 0.16, 'square', 0.08), 90)
}
