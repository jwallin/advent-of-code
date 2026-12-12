import { getInput, log, sum } from '../../utils';

type ButtonFn = (a: RegExpMatchArray, digits: string) => string;

const btns: Record<string, ButtonFn> = {
  '\\[(\\d)\\]': ButtonFn => {
    const d = String(a[1]);
    if (digits === '0') {
      return d;
    }
    const newVal = digits + d;
    if (newVal.length > 4) {
      return digits;
    }
    return newVal;
  },

  '\\[/(\\d)\\]': (a:RegExpMatchArray, digits: string) => {
    const d = String(a[1]);
    if (digits === '0') {
      return '0';
    }
    return Math.floor(Number(digits) / Number(d)).toString()
  },

  '\\[\\*(\\d)\\]': (a:RegExpMatchArray, digits: string) => {
    const d = String(a[1]);
    if (digits === '0') {
      return '0';
    }
    
    const newVal = (Number(digits) * Number(d)).toString();
    if (newVal.length > 4) {
      return digits;
    }
    return newVal;
  },

  '\\[(\\d)->(\\d)\\]': (a:RegExpMatchArray, digits: string) => {
    const d1 = String(a[1]);
    const d2 = String(a[2]);
    return digits.replace(new RegExp(d1, 'g'), d2);
  },

  '\\[oct\\]': (a:RegExpMatchArray, digits: string) => {

    const newVal = Number(digits).toString(8);
    if (newVal.length > 4) {
      return digits;
    }
    return newVal;
  },

  '\\[bksp\\]': (a:RegExpMatchArray, digits: string) => {
    const d = digits.split('');
    d.pop();
    if (d.length === 0) {
      return '0';
    }
    return d.join('')
  },
}

function pressButton(button:string, digits:string):string {

  const keys = Object.keys(btns);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const m = button.match(new RegExp(key))
    if (m) {
      const fn = btns[key];
      return fn(m, digits);
    }
  }
  
  return digits;
  
}

async function partOne() {
  const buttons = (await getInput())[0].split(' ');

  const permutations:string[][] = [];
  for (let i = 0; i < buttons.length; i++)
    for (let j = -1; j < buttons.length; j++)
      for (let k = -1; k < buttons.length; k++)
        permutations.push([buttons[i], buttons[j], buttons[k]]);
  
  const s = new Map<number, string[]>();
  permutations.forEach(btns => {
    const toPress = btns.filter(x => x !== undefined);
    let digits = '0';
    toPress.forEach(b => {
      digits = pressButton(b, digits);
    });
    if (!s.has(Number(digits))) {
      s.set(Number(digits), toPress)
    }
  });

  const a = Array.from(s.keys());
  a.sort((a, b) => a - b)
  log(a.reduce(sum))
}

async function partTwo() {
  const buttons = (await getInput())[0].split(' '); 

  const s = new Set<number>();
  const q = new Set<string>();

  const digitsToCheck = ['0'];
  while (digitsToCheck.length > 0) {
    const digits = digitsToCheck.pop()!;
    buttons.forEach(b => {
      if(q.has(digits + b)) {
        return
      }
      const d2 = pressButton(b, digits);
      s.add(Number(d2))
      
      q.add(digits + b);
      digitsToCheck.push(d2)
    })
  }

  const a = Array.from(s.keys());
  log(a.reduce(sum))
}

partTwo();