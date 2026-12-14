const { program } = require("./data");
const { compile } = require("./part_1");

const getTheErrorCode = (program) => {
  let result = [...program];
  for (let noun = 0; noun < 100; noun++) {
    for (let verb = 0; verb < 100; verb++) {
      result[1] = noun;
      result[2] = verb;

      if (compile(result)[0] === 19690720) return 100 * noun + verb;
    }
  }
  return 0;
};

console.log(getTheErrorCode(program));
