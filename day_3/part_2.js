const { data1, data2 } = require("./data");

// const input = ["U5", "R5", "L10", "D10"];

const getVectors = (input) =>
  input.map((ele) => {
    const [direction, ...steps] = ele.split("");
    return { direction, steps: Number(steps.join("")) };
  });

const goUp = (points, steps) => {
  const lastPoint = points.at(-1);
  return { x: lastPoint.x, y: lastPoint.y + steps };
};
const goDown = (points, steps) => {
  const lastPoint = points.at(-1);
  return { x: lastPoint.x, y: lastPoint.y - steps };
};
const goLeft = (points, steps) => {
  const lastPoint = points.at(-1);
  return { x: lastPoint.x - steps, y: lastPoint.y };
};
const goRight = (points, steps) => {
  const lastPoint = points.at(-1);
  return { x: lastPoint.x + steps, y: lastPoint.y };
};

const increaseBy1 = (number) => number + 1;
const decreaseBy1 = (number) => number - 1;

const increaseX = (firstPoint, secondPoint) => {
  const newPoints = [firstPoint];

  let i = 0;
  modify = secondPoint.x - firstPoint.x < 0 ? decreaseBy1 : increaseBy1;
  while (newPoints.at(-1).x !== secondPoint.x) {
    newPoints.push({ x: firstPoint.x + i, y: firstPoint.y });
    i = modify(i);
  }

  return newPoints.slice(2);
};

const increaseY = (firstPoint, secondPoint) => {
  const newPoints = [firstPoint];

  let i = 0;
  modify = secondPoint.y - firstPoint.y < 0 ? decreaseBy1 : increaseBy1;
  while (newPoints.at(-1).y !== secondPoint.y) {
    newPoints.push({ x: firstPoint.x, y: firstPoint.y + i });
    i = modify(i);
  }

  return newPoints.slice(2);
};

const generateAllPoints = (points) => {
  const allPoints = [{ x: 0, y: 0 }];
  for (let index = 0; index < points.length - 1; index++) {
    if (points[index].x === points[index + 1].x) {
      allPoints.push(increaseY(points[index], points[index + 1]));
    } else if (points[index].y === points[index + 1].y) {
      allPoints.push(increaseX(points[index], points[index + 1]));
    }
  }

  return allPoints.flat(1);
};

const convertIntoPoints = (input) => {
  const vectors = getVectors(input);
  const points = [{ x: 0, y: 0 }];
  const directions = {
    U: goUp,
    D: goDown,
    L: goLeft,
    R: goRight,
  };

  for (const vector of vectors) {
    points.push(directions[vector.direction](points, vector.steps));
  }

  return points;
};

const isInside = (point1, branch) => {
  return (
    (point1.x >= branch[0].x &&
      point1.x <= branch[1].x &&
      point1.y >= branch[0].y &&
      point1.y <= branch[1].y) ||
    (point1.x <= branch[0].x &&
      point1.x >= branch[1].x &&
      point1.y <= branch[0].y &&
      point1.y >= branch[1].y)
  );
};

const getStepCounts = (circuit1, circuit2Points) => {
  const stepsForIntersections = [];
  let stepsFor1 = 0;
  for (let index = 0; index < circuit1.length - 1; index++) {
    const branch = [circuit1[index], circuit1[index + 1]];
    stepsFor1 +=
      Math.abs(branch[1].x - branch[0].x) + Math.abs(branch[1].y - branch[0].y);
    for (let stepsFor2 = 0; stepsFor2 < circuit2Points.length; stepsFor2++) {
      const point = circuit2Points[stepsFor2];
      if (isInside(point, branch)) {
        const stepsTillIntersection =
          Math.abs(point.x - branch[1].x) + Math.abs(point.y - branch[1].y);

        stepsForIntersections.push(
          Math.abs(stepsFor1 - stepsTillIntersection) + stepsFor2,
        );
      }
    }
  }

  return stepsForIntersections.slice(1);
};

const getDistance = (point) => Math.abs(point.x) + Math.abs(point.y);

const getNearestPoint = (points) => Math.min(...points.map(getDistance));

const inp1 = `R75,D30,R83,U83,L12,D49,R71,U7,L72`.split(",");
const inp2 = `U62,R66,U55,R34,D71,R55,D58,R83`.split(",");

const getMinSteps = (inp1, inp2) => {
  const circuit1 = convertIntoPoints(inp1);
  const circuit2Points = generateAllPoints(convertIntoPoints(inp2));

  const minStepCount = Math.min(...getStepCounts(circuit1, circuit2Points));

  return minStepCount;
};

console.log(getMinSteps(inp1, inp2));

// console.log(getIntersectionPoints(circuit1, circuit2Points));
