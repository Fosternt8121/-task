import { useState, useEffect } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'
import { playDone } from '../sounds'

const WORK = 25 * 60
const BREAK = 5 * 60
const LONG_BREAK = 15 * 60

export default function Pomodoro() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const [phase, setPhase] = useState('idle')
  const [seconds, setSeconds] = useState(WORK)
  const [cycles, setCycles] = useState(
