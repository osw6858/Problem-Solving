function solution(k, t) {
  let answer = 0
  const map = new Map()

  for(let i = 0; i < t.length; i++) {

    if(!map.has(t[i])) {
      map.set(t[i], 1)
    }else {
      let v = map.get(t[i])
      map.set(t[i], v += 1)
    }
  }

  const sortByValue = [...map].sort((a, b) => b[1] - a[1]);
  let temp = 0

  for(let i = 0; i < sortByValue.length; i++) {
    temp += sortByValue[i][1]

    if(temp >= k) {
      answer = i + 1
      break
    }
  }

  return answer

}

// 이 문제는 그리디/정렬 문제인거 같음
// 1. t를 정렬 후 Map에 넣는다
// 2. for문을 돌면서 각 크기의 갯수를 센다
// 3. 갯수가 큰것부터 정렬해서 for문 안에서 value값이 k 이상이 될때까지 더한다
// 4. k 이상일때의 i 값을 리턴한다?