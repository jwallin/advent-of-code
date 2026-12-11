import { getInput, log, } from '../../utils';
import { Matrix } from '../../utils/matrix';
import { Position, equals } from '../../utils/position';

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
  const input = (await getInput()).map(Number);
  log(input);
}

partOne();