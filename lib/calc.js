module.exports = (expr) => {
  if (!/^[0-9+\-*/(). ]+$/.test(expr)) throw new Error('Invalid expression');
  return eval(expr);
};
