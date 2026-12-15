const { data } = require("./data");

const getParameter = ({ program, ip }, modes) => {
  return modes.map((mode, index) =>
    mode === 1 ? ip + index + 1 : program[ip + index + 1],
  );
};

const add = (machine, parameterModes) => {
  const { program, ip } = machine;
  const [op1, op2, res] = getParameter(machine, parameterModes);

  program[res] = program[op1] + program[op2];
  machine.ip = ip + 4;

  return machine;
};

const mul = (machine, parameterModes) => {
  const { program, ip } = machine;
  const [op1, op2, res] = getParameter(machine, parameterModes);

  program[res] = program[op1] * program[op2];
  machine.ip = ip + 4;

  return machine;
};

const insertValue = (machine, parameterModes) => {
  const { program, ip } = machine;
  const [targetCell] = getParameter(machine, parameterModes);
  program[targetCell] = 5;
  machine.ip = ip + 2;

  return machine;
};

const generateOutput = (machine, parameterModes) => {
  const { program, ip } = machine;
  const [targetCell] = getParameter(machine, parameterModes);
  console.log(program[targetCell]);
  machine.ip = ip + 2;

  return machine;
};

const jumpIfTrue = (machine, parameterModes) => {
  const { program, ip } = machine;
  const [op1, op2] = getParameter(machine, parameterModes);
  machine.ip = program[op1] !== 0 ? program[op2] : ip + 3;

  return machine;
};

const jumpIfFalse = (machine, parameterModes) => {
  const { program, ip } = machine;
  const [op1, op2] = getParameter(machine, parameterModes);
  machine.ip = program[op1] === 0 ? program[op2] : ip + 3;

  return machine;
};

const lessThan = (machine, parameterModes) => {
  const { program, ip } = machine;
  const [op1, op2, trg] = getParameter(machine, parameterModes);
  program[trg] = program[op1] < program[op2] ? 1 : 0;
  machine.ip += 4;

  return machine;
};

const equal = (machine, parameterModes) => {
  const { program, ip } = machine;
  const [op1, op2, trg] = getParameter(machine, parameterModes);
  program[trg] = program[op1] === program[op2] ? 1 : 0;
  machine.ip += 4;

  return machine;
};

const halt = (machine) => {
  return { ...machine, ishault: true };
};

const shouldRun = (machine, opecodes) => {
  const { program, ip, ishault } = machine;
  const [instruction] = parseInstruction(program[ip]);
  return instruction in opecodes && !ishault;
};

const turnIntoNumbers = (stringArray) => {
  return stringArray.map((num) => Number(num));
};

const parseInstruction = (input) => {
  const parsedData = `${input}`.padStart(5, "0").split("").toReversed();
  const instruction = Number(parsedData[1] + parsedData[0]);
  parsedData.splice(0, 2);
  const parsedInstruction = [instruction, ...turnIntoNumbers(parsedData)];
  return parsedInstruction;
};

const compile = (input) => {
  const program = [...input];
  const opecodes = {
    1: add,
    2: mul,
    3: insertValue,
    4: generateOutput,
    5: jumpIfTrue,
    6: jumpIfFalse,
    7: lessThan,
    8: equal,
    99: halt,
  };
  let machine = { program, ip: 0, ishault: false };

  while (shouldRun(machine, opecodes)) {
    // console.log(machine);
    const [instruction, ...parametersMode] = parseInstruction(
      program[machine.ip],
    );

    machine = opecodes[instruction](machine, parametersMode);
  }
  // console.log(machine);

  return machine.program;
};
// compile([
//   3, 3, 1105, -1, 9, 1101, 0, 0, 12, 8, 1, 1, 14, 99, 7, 16, 1, 18, 6, 0, 22,
//   99, 5, 1, 26, 25, 1, 1, 1, 1, 99,
// ]);
// compile([3, 3, 1105, -1, 9, 1101, 0, 0, 12, 4, 12, 99, 1]);

compile(data);

module.exports = { parseInstruction, compile };
