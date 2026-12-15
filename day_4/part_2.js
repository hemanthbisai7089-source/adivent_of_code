// 165432-707912

const hasValidPair = (elements) => {
  for (let index = 0; index < elements.length - 1; index++) {
    if (
      elements[index] === elements[index + 1] &&
      elements[index + 1] !== elements[index + 2] &&
      elements[index - 1] !== elements[index]
    )
      return true;
  }
  return false;
};

const areInAccendingOrder = (elements) => {
  for (let index = 0; index < elements.length - 1; index++) {
    if (elements[index] > elements[index + 1]) return false;
  }
  return true;
};

const valid = (number) => {
  const elements = `${number}`.split("");
  return areInAccendingOrder(elements) && hasValidPair(elements);
};

const getPossibleInputs = () => {
  let count = 0;
  for (let number = 164532; number < 707912; number++) {
    if (valid(number)) {
      count++;
    }
  }
  return count;
};

console.log(getPossibleInputs());
