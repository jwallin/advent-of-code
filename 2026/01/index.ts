import { getInput, multiply } from '../../utils';



async function orderedNumbers() {
  const input = (await getInput()).map(Number);
  const v = input.reduce<Map<number, number>>((agg, n) => {
    const currVal = agg.get(n) ?? 0;
    agg.set(n, currVal + 1);
    return agg;
  }, new Map<number, number>());
  console.log(v);
  const s = [...v.keys()].sort((a, b) => {
    return (v.get(b) ?? 0) - (v.get(a) ?? 0);
  });
  return s;
}

async function partOne() {
  const s = await orderedNumbers();
  console.log(s.slice(0, 3).reduce(multiply))
}

async function partTwo() {
  const s = await orderedNumbers();
  console.log(s.slice(s.length - 3).reduce(multiply))
}

partOne();
partTwo();