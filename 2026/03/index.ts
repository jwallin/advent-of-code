import { getInput, log, arrayEquals} from '../../utils';
import { Matrix } from '../../utils/matrix';
import { Position, equals, toKey } from '../../utils/position';

async function partOne() {
  const input = (await getInput()).map(x => x.split(''))
  const m = new Matrix(input);
  const trees = m.positionsWithValue('#');
  let numSquares = 0;
  trees.forEach(t => {
    log(`Testing ${t.x},${t.y}`)
    // Checking candidate opposite trees
    trees
      .filter(t2 => t2.x > t.x && t2.y > t.y)
      .filter(t2 => t2.x - t.x == t2.y - t.y) // Must be equal distance)
      .forEach(t2 => {
      if (trees.some(c => c.x == t.x && c.y == t2.y) && trees.some(c => c.x == t2.x && c.y == t.y)) {
        log('found !')
        numSquares++;
      }
    })
  })
  log(numSquares)
}

async function partTwo() {
  const input = (await getInput()).map(x => x.split(''))
  const m = new Matrix(input);
  const trees = m.positionsWithValue('#');
  const found:Position[][] = [];

  trees.forEach(t => {
    // Checking candidate trees
    trees
      .filter(t2 => t2.y >= t.y && !equals(t, t2))
      .forEach(t2 => {
        const distX = t2.x - t.x;
        const distY = t2.y - t.y;
        
        // Assume we've found the next tree
        const p1:Position = {x: t2.x - distY, y: t2.y + distX};
        const p2:Position = {x: p1.x - distX, y: p1.y - distY};
        
        if (trees.some(c => equals(p1, c)) && trees.some(c => equals(p2, c))) {
          const s = [t,t2,p1,p2];
          if (!found.some(x => arrayEquals(x.map(toKey).sort(), s.map(toKey).sort()))) {
            found.push(s)
          }
        }
      })
  })
  log(found.length)
}

partTwo();