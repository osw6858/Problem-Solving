function solution(food) {
  let answer = ''

  for(let i = 1; i < food.length; i++) {
    const half = Math.floor(Number(food[i])/2)
    answer += String(i).repeat(half)
  }

  const revers = answer.split('').reverse().join('')

  return answer + "0" + revers
}