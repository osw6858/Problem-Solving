function solution(numbers) {
  const sort = numbers.map(String).sort((a,b) => (b+a) - (a+b)).join('')

  return sort[0] == "0" ? "0" : sort
}