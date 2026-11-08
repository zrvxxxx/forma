const parser = (string: string, delimiter = '!') => {
  const [first, second] = string.split(delimiter)

  return {
    first: first ?? '',
    second: second ?? '',
  }
}

export default parser
