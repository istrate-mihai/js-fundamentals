// 01-types/predict.mjs
console.log(typeof null);
console.log(0 == "0", 0 === 0);
console.log(null == undefined, null === undefined);
console.log("" == 0, [] == false);
console.log(NaN === NaN, Number.isNaN(NaN));
console.log(1 + "2", "3" * "4");
console.log([] == true, {} == false, "0" == false);
if ([]) {
  console.log([]);
}
if ({}) {
  console.log({});
}
if ("0") {
  console.log("0");
}
