import { chunkArray, getInput, log } from '../../utils';


async function partOne() {
  const barcodes = (await getInput()).map(s => s.split(''));
  let total = 0;
  barcodes.forEach(b => {
    const numInst =  calcNumInstructions(b);
    log(b.join(''), numInst);
    total += numInst
  });
  log(total);
}

function calcNumInstructions(b: string[]) {
  for (let numInstructions = 1; numInstructions < b.length; numInstructions++) {
    const chunks = chunkArray(b, numInstructions);
    const v = areValid(numInstructions, chunks);
    if (v) {
      return numInstructions;
    }

  }
  return b.length;
}

function areValid(numInstructions: number, chunks: string[][]) {
  for (let i = 0; i < numInstructions; i++) {
    const col = chunks.map(c => c[i]);
    const allColors = col.filter(x => x !== '?' && x !== undefined);
    const match = allColors.every(v => v === allColors[0]);
    if (!match) {
      return false;
    }
  }
  //log('match', numInstructions);
  //log(chunks)
      //log(allColors)
  return true;
}

async function partTwo() {
  const barcode = (await getInput()).join('')
  const numInstr = calcNumInstructions(barcode.split(''));
  log(numInstr)
}

partTwo();