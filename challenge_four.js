// challenge_four.js
// Task 1: Custom Map Function
// Task 2: Custom Filter Function
// Task 3: Custom Some Function
// Task 4: Custom Every Function
// Task 5: Custom Reduce Function
// Task 6: Custom Includes Function




// Task 1: Custom Map Function

function customMap(arr, callback) {
    var result = [];
    for (var i = 0; i < arr.length; i++) {
        result.push(callback(arr[i], i, arr));
    }
    return result;
}

let numbers = [1, 2, 3];
let doubled = customMap(numbers, function(num) { return num * 2; });
console.log("Task 1 Output:", doubled); // [2, 4, 6]


// Task 2: Custom Filter Function

function filter(arr, callback) {
    var result = [];
    for (var i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            result.push(arr[i]);
        }
    }
    return result;
}

let filtered = filter([1, 2, 3, 4, 15], function(val) { return val < 10; });
console.log("Task 2 Output:", filtered); // [1, 2, 3, 4]


// Task 3: Custom Some Function

function some(arr, callback) {
    for (var i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            return true;
        }
    }
    return false;
}

let someResult = some([1, 2, 3, 4], function(val) { return val > 5; });
console.log("Task 3 Output:", someResult); // false


// Task 4: Custom Every Function

function every(arr, callback) {
    for (var i = 0; i < arr.length; i++) {
        if (!callback(arr[i], i, arr)) {
            return false;
        }
    }
    return true;
}

let everyResult = every([1, 2, 3], function(val) { return val > 0; });
console.log("Task 4 Output:", everyResult); // true


// Task 5: Custom Reduce Function

function reduce(arr, callback, initialValue) {
    var accumulator = (initialValue !== undefined) ? initialValue : arr[0];
    var startIndex = (initialValue !== undefined) ? 0 : 1;

    for (var i = startIndex; i < arr.length; i++) {
        accumulator = callback(accumulator, arr[i], i, arr);
    }
    return accumulator;
}

let sum = reduce([1, 2, 3], function(acc, num) { return acc + num; });
console.log("Task 5 Output:", sum); // 6


// Task 6: Custom Includes Function

function includes(arr, callback) {
    for (var i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            return true;
        }
    }
    return false;
}

let includesResult = includes([1, 2, 3], function(val) { return val === 2; });
console.log("Task 6 Output:", includesResult); // true
