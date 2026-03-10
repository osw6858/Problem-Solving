function solution(picks, minerals) {
  let answer = 0
  const maxCount = picks.reduce((acc,cur) => acc + cur, 0) * 5
  const maxMinerals = minerals.slice(0, maxCount)

  // console.log(maxMinerals)

  let chunks = []
  let temp = { dia: 0, iron: 0, stone: 0, weight: 0 }

  for (let i = 0; i < maxMinerals.length; i++) {
    const m = maxMinerals[i]
    if (m === "diamond") {
      temp.dia++
      temp.weight += 25
    } else if (m === "iron") {
      temp.iron++
      temp.weight += 5
    } else {
      temp.stone++
      temp.weight += 1
    }

    if ((i + 1) % 5 === 0 || i === maxMinerals.length - 1) {
      chunks.push(temp);
      temp = { dia: 0, iron: 0, stone: 0, weight: 0 }
    }
  }

  chunks.sort((a,b) => b.weight - a.weight)

  for(const c of chunks) {
    if(picks[0] > 0) {
      answer += c.dia + c.iron + c.stone
      picks[0]--
    }else if(picks[1] > 0){
      answer += c.dia * 5 + c.iron + c.stone
      picks[1]--
    }else{
      answer += c.dia * 25 + c.iron * 5 + c.stone
      picks[2]--
    }
  }

  return answer

}
// 그리디로 푸는 문제 5개씩 자르는게 핵심 아이디어
// 1. 가지고 있는 곡괭이로 최대 몇번 캘 수 잇는지 계산
// 2. 갯수보다 초과인 광물은 컷 (어차피 못캠)
// 3. 광물을 5개씩 자른 후 5개의 최대 가중치 계산
// 4. 최대 가중치를 기준으로 광물 정렬
// 5. 정렬된 광물을 가장 좋은 곡괭이 순서대로 캐면서 피로도 누적 계산