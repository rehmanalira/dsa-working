let arr = [1, 2, 3, 4, 5];
let max = 0;
let min = 0;
let sum = 0;




for (let i = 0; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }

  if (arr[i] < arr[i + 1]) {
    min = arr[i];
  }

  if (arr[i] % 2 == 0) {
    console.log(arr[i] + " is even");
  }

  sum += arr[i];
}
console.log(max);
console.log("sum is" + sum);
console.log("mins is" + max);
// console.log("sum is" + min);
// Two sum problem DOne
