// Maximum and minimum of an array using minimum number of comparisons

// var minimumDeletions = function (nums) {
//     let min = +Infinity;
//     let max = -Infinity;

//     let indexMin = 0;
//     let indexMax = 0;

//     for (let i = 0; i < nums.length; i++) {
//         if (min >= nums[i]) {
//             min = nums[i]
//             indexMin = i;
//         }
//         if (max <= nums[i]) {
//             max = nums[i]
//             indexMax = i;
//         }
//     }

//     let itemToRemoveNo = Math.max(indexMax, indexMin) + 1
//     return itemToRemoveNo;
// };

// console.log(minimumDeletions([0, -4, 19, 1, 8, -2, -3, 5]))

// min 1, max 5 length = 7

function isSorted(arr) {

    let sorted = true;
    let sortedArr = [...arr].sort((a, b) => a - b)
    console.log(sortedArr)

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== sortedArr[i]) {
            sorted = false
        }
    }

    return sorted
}
// console.log(isSorted([10, 20, 30, 50, 70, 60]))

function reverseString(s) {
    // code here
    return s.split('').reverse().join('')
}

// console.log(reverseString('Sanket'))

// First n Fibonacci - https://www.geeksforgeeks.org/problems/print-first-n-fibonacci-numbers1002/1

function fibonacciNumbers(N) {
    // code here
    if (N == 1) return [0]
    if (N == 2) return [0, 1]

    fib_array = [0, 1]
    for (let i = 2; i < N; i++) {
        next_fib = fib_array[i - 1] + fib_array[i - 2]
        fib_array.push(next_fib);
    }

    return fib_array
}

// console.log(fibonacciNumbers(10))

// Nth Fibonacci Number - https://www.geeksforgeeks.org/problems/nth-fibonacci-number1335/1
function fibonacciNumbers(N) {
    // code here
    if (N == 1) return [0]
    if (N == 2) return [0, 1]

    let fib_array = [0, 1]
    for (let i = 2; i < N; i++) {
        let next_fib = fib_array[i - 1] + fib_array[i - 2]
        fib_array.push(next_fib);
    }

    return fib_array[N]
}

// console.log(fibonacciNumbers(3))

// 14. Longest Common Prefix - https://leetcode.com/problems/longest-common-prefix/description/?envType=problem-list-v2&envId=eeudwo2i

function longestCommonPrefix(aarrs) {

    let prefix = aarrs[0];

    for (let i = 1; i < aarrs.length; i++) {
        while (!aarrs[i].startsWith(prefix)) {
            prefix = prefix.slice(0, -1); // remove last index letter

            if (aarrs[i] === "") return ""
        }
    }

    return prefix;
}

// console.log(longestCommonPrefix(["f"]))

// 15. 3Sum - https://leetcode.com/problems/3sum/description/?envType=problem-list-v2&envId=eeudwo2i

function threeSum(nums) {
    //i, j, k must be different
    // No duplicate triplets

    const result = [];
    nums.sort((a, b) => a - b) // sorting array
    for (let i = 0; i < nums.length; i++) {

        if (i > 0 && nums[i] === nums[i - 1]) continue;

        let left = i + 1;
        let right = nums.length - 1;

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);

                while (left < right && nums[left] === nums[left + 1]) left++;
                while (left < right && nums[right] === nums[right - 1]) right--;

                left++;
                right--;
            } else if (sum < 0) {
                left++; //need bigger sum
            } else {
                right--; //need smaller sum
                
            }
        }
    }

    return result;
}

console.log(threeSum([-1, 0, 1, 2, -1, -4]))