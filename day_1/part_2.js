const { masses } = require("./masses.js");
const { getFuel, sumOfelements } = require("./part_1");

const getFuelForFuel = (element) => {
  const fuelsForFuel = [getFuel(element)];
  while (fuelsForFuel.at(-1) > 0) {
    fuelsForFuel.push(getFuel(fuelsForFuel.at(-1)));
  }
  fuelsForFuel.pop();
  return fuelsForFuel;
};

const mapToFule = (masses) => {
  return masses.map(getFuelForFuel).map(sumOfelements);
};

const getFuleNeeded = (masses) => {
  const fule = mapToFule(masses);
  const fuelRequired = sumOfelements(fule);
  return fuelRequired;
};

console.log(getFuleNeeded(masses));
