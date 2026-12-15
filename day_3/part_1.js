const { data } = require("./data");

const input = ["U5", "R5", "L10", "D10"];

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

const convertIntoPoints = (vectors) => {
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

convertIntoPoints(getVectors(data));
