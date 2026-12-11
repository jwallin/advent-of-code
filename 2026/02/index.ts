import { getInput,log } from '../../utils';
const waypoints = 'roygbv'.split('');

async function partOne() {  
  const input = (await getInput()).map(String)[0].split('');
  log(input)
  log(waypoints)
  let p = 0;
  
  let s:string[] = waypoints;

  const steps = input.reduce<number>((agg, v) => {
    s = s.concat(waypoints);
    p = s.indexOf(v, 1);
    s.splice(0,p);
    return agg + p;
  }, 0);
  log(steps)
}

function distance<T>(arr: T[], a:T, b:T) {
  if (a == b) {
    return arr.length;
  }

  return (arr.indexOf(b) - arr.indexOf(a) + arr.length) % arr.length;
}

function furthest(availableWayPoints:string[], current:string):[string,number] {
  const filtered = waypoints.filter(x => availableWayPoints.some(y => y == x));
  filtered.sort((a,b) => {
    return Math.sign(distance(waypoints, current, b) - distance(waypoints, current, a))
  })
  return [filtered[0], distance(waypoints, current, filtered[0])];
}

async function partTwo() {
  const input = (await getInput()).map(String)[0].split('');
  let c = 'r';
  const instructions = input.reduce((agg, v) => {
    const currVal = agg.get(v) ?? 0;
    agg.set(v, currVal + 1);
    return agg;
  }, new Map<string, number>());

  let n = 0;
  let total = 0;
  while ([...instructions.values()].some(x => x > 0)) {
    [c, n] = furthest([...instructions.keys()].filter(k => instructions.get(k) ?? 0 > 0), c)
    const remaining = instructions.get(c) ?? 0;
    instructions.set(c, remaining - 1)
    total += n;
  }
  log(total)
}
  
partOne()
partTwo();