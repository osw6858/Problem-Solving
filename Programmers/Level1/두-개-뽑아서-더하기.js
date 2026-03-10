function solution(numbers) {
  let index = 0
  const answer = []

  while(index <= numbers.length) {
    for(let i = index + 1; i < numbers.length; i++) {
      answer.push(numbers[index] + numbers[i])
    }
    index += 1
  }


  return [...new Set(answer.sort((a,b) => a - b))]
}
