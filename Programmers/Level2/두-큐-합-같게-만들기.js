function solution(queue1, queue2) {
  let sum1 = queue1.reduce((acc, cur) => acc + cur, 0)
  let sum2 = queue2.reduce((acc, cur) => acc + cur, 0)
  const avg = (sum1 + sum2) / 2

  if((sum1 + sum2) % 2 !== 0) return -1

  const combin = [...queue1, ...queue2]

  let first = 0
  let second = queue1.length
  let count = 0
  const maxLoop = combin.length * 2

  while(count <= maxLoop) {
    if(sum1 === avg) return count

    if(sum1 > avg) {
      sum1 = sum1 - combin[first]
      first++
    }else {
      sum1 = sum1 + combin[second]
      second++
    }

    if(first > combin.length) first = 0
    if(second > combin.length) second = 0

    count++
  }

  return -1
}

// 이 문제는 투포인터 유형, 힙을 커다란 원형 컨베이어 벨트로 생각하고 합치는게 핵심 아이디어
// 1. 큐 두개의 각각의 합과 두개의 평균을 구한다
// 2. 포인터 2개를 설정한다(하나는 맨 첫번째, 두번째는 뒤에 이어붙인 큐의 첫번째)
// 3. 이어붙인 큐를 순환(원형 컨베이어 벨트로 생각) 하면서 평균값과 큐의 합을 비교한다
// 4. 합이 평균보다 크다면 첫번쨰 포인터 증가/현재값을 합에서 뺴기, 작다면 두번쨰 포인터 증가/현재값을 합에다 더하기 & 매 루프당 카운트 증가
// 5. 합이 평균과 같아지면 카운트 값을 리턴한다