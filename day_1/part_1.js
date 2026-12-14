const { masses } = require("./masses.js");

const getFuel = (mass) => Math.floor(mass / 3) - 2;
const add = (a, b) => a + b;

const sumOfelements = (data) => {
  return data.reduce(add, 0);
};

const getFuleRequired = (masses) => {
  const fuleForEachStar = masses.map(getFuel);
  const totalFuleRequired = sumOfelements(fuleForEachStar);

  return totalFuleRequired;
};

module.exports = { getFuel, sumOfelements, getFuleRequired, add };
