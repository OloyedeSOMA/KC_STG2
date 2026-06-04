function flattenArray(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
      result.push(arr[i][j]);
    }
  }

  return result;
}

console.log(flattenArray([[1, 2, 3], [4, 5], [6, 7, 8, 9]]));

function commonElements(arr1, arr2, arr3) {
  let result = [];

  for (let i = 0; i < arr1.length; i++) {
    if (arr2.includes(arr1[i]) && arr3.includes(arr1[i])) {
      result.push(arr1[i]);
    }
  }

  return result;
}

console.log(commonElements(
  [1, 2, 3, 4],
  [3, 4, 5],
  [3, 4, 5, 6]
));

function uniqueElements(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }

  return result.sort((a, b) => a - b);
}

console.log(uniqueElements([1, 3, 2, 3, 4, 5, 4, 2, 5, 6]));

function kebabToCamel(str) {
  let words = str.split("-");

  let result = words[0];

  for (let i = 1; i < words.length; i++) {
    result +=
      words[i][0].toUpperCase() +
      words[i].slice(1);
  }

  return result;
}

console.log(kebabToCamel("hello-there"));