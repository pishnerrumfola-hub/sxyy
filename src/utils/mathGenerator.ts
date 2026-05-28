import { Question, QuestionType } from '../types';

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateQuestion(level: number): Question {
  const types: QuestionType[] = ['SUM_DIFF', 'SUM_MULT', 'DIFF_MULT'];
  const type = types[Math.floor(Math.random() * types.length)];
  
  let qText = '';
  let answer = 0;
  let hint = '';
  const id = Math.random().toString(36).substr(2, 9);

  if (type === 'SUM_DIFF') {
    // 和差问题: (S+D)/2, (S-D)/2
    // 保证 S+D 是偶数
    const small = getRandomInt(5 + level, 20 + level);
    const diff = getRandomInt(2, 10 + Math.floor(level / 2)) * 2;
    const large = small + diff;
    const sum = small + large;
    
    const askLarge = Math.random() > 0.5;
    answer = askLarge ? large : small;
    qText = `两个数字的和是 ${sum}，它们的差是 ${diff}。请问较${askLarge ? '大' : '小'}的那个数是多少？`;
    hint = "提示：(和 + 差) ÷ 2 = 大数，(和 - 差) ÷ 2 = 小数";
    
  } else if (type === 'SUM_MULT') {
    // 和倍问题: S / (n+1)
    const small = getRandomInt(3 + level, 15 + level);
    const multiple = getRandomInt(2, 4 + Math.floor(level / 5));
    const large = small * multiple;
    const sum = small + large;
    
    const askLarge = Math.random() > 0.5;
    answer = askLarge ? large : small;
    qText = `小算Bot有两个能量包，总能量为 ${sum}。其中大包能量是小包的 ${multiple} 倍。请问${askLarge ? '大' : '小'}包的能量是多少？`;
    hint = `提示：和 ÷ (倍数 + 1) = 1倍量(小数)`;
    
  } else {
    // 差倍问题: D / (n-1)
    const small = getRandomInt(5 + level, 15 + level);
    const multiple = getRandomInt(2, 5 + Math.floor(level / 5));
    const large = small * multiple;
    const diff = large - small;
    
    const askLarge = Math.random() > 0.5;
    answer = askLarge ? large : small;
    qText = `数字星球上两台机器的零件差为 ${diff} 个，其中 A 机器的零件数是 B 机器的 ${multiple} 倍。请问${askLarge ? 'A' : 'B'}机器有多少零件？`;
    hint = `提示：差 ÷ (倍数 - 1) = 1倍量(小数)`;
  }

  // 生成干扰项
  const options = new Set<number>([answer]);
  while (options.size < 4) {
    const offset = getRandomInt(-10, 10);
    const val = Math.max(1, answer + offset);
    if (val !== answer) options.add(val);
  }

  return {
    id,
    type,
    text: qText,
    answer,
    options: Array.from(options).sort((a, b) => a - b),
    hint
  };
}
