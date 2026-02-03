function once(fn) {
  let hasRun = false;

  return function () {
    if (hasRun) return;
    hasRun = true;
    fn();
  };
}
function greet() {
  console.log("Hello");
}

const greetOnce = once(greet);

greetOnce(); // Hello
greetOnce(); // no output
greetOnce(); // no output
