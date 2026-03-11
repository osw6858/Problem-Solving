function solution(t) {
  let answer = 0
  const map1 = new Map()
  const map2 = new Map()

  for (let i = 0; i < t.length; i++) {
    map1.set(t[i], (map1.get(t[i]) || 0) + 1)
  }

  for (let i = 0; i < t.length; i++) {
    const topping = t[i]

    map2.set(topping, (map2.get(topping) || 0) + 1)

    let v1 = map1.get(topping)
    map1.set(topping, v1 - 1)

    if (map1.get(topping) === 0) {
      map1.delete(topping)
    }

    if (map1.size === map2.size) {
      answer++
    }
  }

  return answer
}

// 이 문제는 해시맵 활용 같음
// 1. 두개의 해시맵을 만든다 하나는 토핑의 갯수 저장, 하나는 빈 해시맵
// 2. for문을 돌면서 t[i] 방에 있는 토핑의 갯수를 뺴고 빈 해시맵에 추가시킨다
// 3. 토핑의 갯수가 0이 되면 delete로 지운다
// 4. 다음 i방으로 넘어가기전에 두개 size를 비교해본다
// 5. 같으면 answer++