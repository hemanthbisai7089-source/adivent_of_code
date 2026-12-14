const { program } = require("./data");

const add = (machine) => {
  const { program, ip } = machine;
  const [op1, op2, res] = program.slice(ip + 1, ip + 4);

  program[res] = program[op1] + program[op2];
  machine.ip = ip + 4;

  return machine;
};

const mul = (machine) => {
  const { program, ip } = machine;
  const [op1, op2, res] = program.slice(ip + 1, ip + 4);

  program[res] = program[op1] * program[op2];
  machine.ip = ip + 4;
  return machine;
};

const halt = (machine) => {
  return { ...machine, ishault: true };
};

const shouldRun = (machine, opecodes) => {
  const { program, ip, ishault } = machine;
  return program[ip] in opecodes && !ishault;
};

const parseInput = (program) => {
  program[1] = 12;
  program[2] = 2;
  return program;
};

const compile = (input) => {
  const program = [...input];
  const opecodes = {
    1: add,
    2: mul,
    99: halt,
  };
  let machine = { program, ip: 0, ishault: false };

  while (shouldRun(machine, opecodes)) {
    machine = opecodes[machine.program[machine.ip]](machine);
  }
  return machine.program;
};

module.exports = { compile };
