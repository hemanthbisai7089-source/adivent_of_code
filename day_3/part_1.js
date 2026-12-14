const getVectors = (input) =>
  input.map((ele) => {
    const [direction, ...steps] = ele.split("");
    return { direction, steps: Number(steps.join("")) };
  });
