const parser = (string: string, delimiter = '!') => {
  const [first, second] = string.split(delimiter)

  return {
    first,
    second,
  }
}

export default parser
