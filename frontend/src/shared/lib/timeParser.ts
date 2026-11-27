const timeParser = (seconds: number | string) => {
  const s = Number(seconds)
  if (Number.isNaN(s)) {
    return
  }

  const minutes = Math.trunc(s / 60)

  return {
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(s - minutes * 60).padStart(2, '0'),
  }
}

export default timeParser
