const parser = (string: string) => {
  const [first, second] = string.split('!')

  return {
    first,
    second,
  }
}

export default parser
