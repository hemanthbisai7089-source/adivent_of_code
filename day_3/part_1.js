const getVectors = (input) =>
  input.map((ele) => {
    const [direction, ...steps] = ele.split("");
    return { direction, steps: Number(steps.join("")) };
  });

const moveUp = (steps, circuitInfo) => {
  const { circuit, ip } = circuitInfo;
  for (let index = 0; index < steps; index++) {
    circuit[ip.row - index][ip.col] += 1;
  }
  ip.row -= steps;
  return circuitInfo;
};

const moveDown = (steps, circuitInfo) => {
  const { circuit, ip } = circuitInfo;
  for (let index = 0; index < steps; index++) {
    circuit[ip.row + index][ip.col] += 1;
  }
  ip.row += steps;
  return circuitInfo;
};

const moveLeft = (steps, circuitInfo) => {
  const { circuit, ip } = circuitInfo;
  for (let index = 0; index < steps; index++) {
    circuit[ip.row][ip.col - index] += 1;
  }
  ip.col -= steps;
  return circuitInfo;
};

const moveRight = (steps, circuitInfo) => {
  const { circuit, ip } = circuitInfo;
  for (let index = 0; index < steps; index++) {
    circuit[ip.row][ip.col + index] += 1;
  }
  ip.col += steps;
  return circuitInfo;
};

const generateCircuit = (vectors) => {
  const steps = vectors.reduce((acc, vector) => [...acc, vector.steps], []);
  const size = steps.reduce((acc, ele) => acc + ele);
  const circuit = [];
  for (let row = 0; row < size; row++) {
    const newRow = [];
    for (let col = 0; col < size; col++) {
      newRow.push(0);
    }
    circuit.push(newRow);
  }

  return circuit;
};

const drawCircuit = (vectors, directions) => {
  const circuit = generateCircuit(vectors);
  const ip = { row: Math.round(circuit.length / 2), col: 0 };
  let circuitInfo = { circuit, ip };

  for (const vector of vectors) {
    circuitInfo = directions[vector.direction](vector.steps, circuitInfo);
  }
  return circuit;
};

const getDistance = (input) => {
  const directions = {
    U: moveUp,
    D: moveDown,
    L: moveLeft,
    R: moveRight,
  };
  const vectors = getVectors(input);
  const circuit = drawCircuit(vectors, directions);
  console.log(circuit);
};

const input =
  "R75,D30,R83,U83,L12,D49,R71,U7,L72,U62,R66,U55,R34,D71,R55,D58,R83".split(
    ",",
  );

getDistance(["U10,R5"]);
