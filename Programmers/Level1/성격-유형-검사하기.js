function solution(survey, choices) {
  let answer = ''
  const status = {
    "R": 0, "T": 0,
    "C": 0, "F": 0,
    "J":0, "M": 0,
    "A":0, "N":0
  }

  const score = {
    1:3,
    2:2,
    3:1,
    4:0,
    5:1,
    6:2,
    7:3
  }

  for(let i = 0; i < survey.length; i++) {
    const first = survey[i][0]
    const second = survey[i][1]
    const select = choices[i]

    if(select <= 3) {
      status[first] += score[select]
    }else if(select >= 5) {
      status[second] += score[select]
    }else{
      continue
    }
  }

  const array = Object.entries(status)

  for(let i = 0; i < array.length; i+=2) {
    const [type, score] = array[i]
    const [type2, score2] = array[i+1]

    if(score > score2) {
      answer += type
    }else if(score < score2){
      answer += type2
    }else {
      answer += type
    }
  }

  return answer
}

// 이 문제는 해시맵 이라 생각
// 1. 각 유형을 객체로 변환
// 2. for문을 돌면서 점수 범위에 따라 점수 분배
// 3. 각 점수에 따른 성격 유형 리턴