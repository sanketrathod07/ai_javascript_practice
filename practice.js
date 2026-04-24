// const arr = [1, 2, 3, 4];

// console.log(arr.reduce((acc, val) => acc + val, 0));

// Reverse String 
const str = "sanket";
const reversed = str.split("").reduce((acc, ch) => ch + acc, "")
// console.log(reversed)

// Max Number in String
const num = [1, 2, 33, 402, 5];
const maxNumber = num.reduce((acc, curr) => {
    if (curr > acc) {
        acc = curr
    }
    return acc
})

// console.log(maxNumber)

const fruits = ["apple", "banana", "apple", "orange", "banana"];

const count = fruits.reduce((acc, fr) => {
    acc[fr] = (acc[fr] || 0) + 1;
    return acc;
}, {})
// console.log(count) // { apple: 2, banana: 2, orange: 1 }



// const arr = [[1, 2], [[3], 4], [5]];

// const flat = arr.reduce((acc, curr) => acc.concat(curr), []);
// const flatq = flat.reduce((acc, curr) => acc.concat(curr), []);
// console.log(flatq)


// const users = [
//     { role: "admin", name: "A" },
//     { role: "admin", name: "A" },
//     { role: "user", name: "B" },
//     { role: "admin", name: "C" },
//     { role: "admin", name: "C" }
// ];

// const grouped = users.reduce((acc, user) => {
//     acc[user.role] = acc[user.role] || [];
//     const isDublicate = acc[user.role].some((u)=> u.name == user.name)

//     if(! isDublicate){
//         acc[user.role].push(user)
//     }
//     return acc;
// }, {})
// console.log(grouped)


// const arr = ["Sanket", 10, 'c', 200, 'Rathod', '@', '300'];

// const sortedArr = {
//     numbers: [],
//     char: [],
//     strings: []
// }

// arr.forEach((item) => {
//     if (typeof item == 'number') sortedArr.numbers.push(item);
//     if (typeof item == 'string') {
//         if (item.length == 1) sortedArr.char.push(item);
//         else sortedArr.strings.push(item);
//     }
// })

// console.log(sortedArr)


// const namedArr=['sanket', 'ant'];
// const str1=namedArr[0].toLowerCase();
// const str2=namedArr[1].toLowerCase();


// function isInArray(){
//     for (let i = 0; i < str2.length; i++){
//         if (!str1.includes(str2[i])){
//             return false;
//         }
//     }

//     return true;
// }
// console.log(isInArray(str1, str2))

// console.log("Sanket" - 100)







// LIST OF CODING QUETIONS IN JAVASCRIPT
// Q1 Write a function that returns the reverse of a string?

// Using for Loop
function reverseString(str) {
    // Initialize an empty string to store the reversed string
    let reversed = "";

    // Iterate through the characters of the input string in reverse order
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

console.log(reverseString("Interview, Happy"))


// 344. Reverse String
// Write a function that reverses a string. The input string is given as an array of characters s.

var reverseString = function (s) {
    let left = 0;
    let right = s.length - 1

    while (left < right) {
        let temp
        temp = s[left];
        s[left] = s[right]
        s[right] = temp

        left++;
        right--;
    }
};

//Q2. Write a function that returns the longest word in the sentence.

function findLongestWord(sentence) {

    const words = sentence.split(" ");
    let logestWord = "";

    for (let word of words) {
        if (word.length > logestWord.length) {
            logestWord = word;
        }
    }
    return logestWord
}

// console.log(findLongestWord("I Love Coding in Javascript"))

// Q3. Write a function that checks whether a given string is a palindrome or not?

function isPalindrom(str) {

    let reveresed = str.split('').reverse().join("");

    return reveresed === str
}

// console.log(isPalindrom('racecar'))




function isPalindrom(num) {

    let reveresed = num.toString().split('').reverse().join("");

    return parseInt(reveresed) === num
}

// console.log(isPalindrom(121))


// Q4. Write a funtion to reverse a number

function reversedNumber(num) {
    let isNegative = num < 0;
    num = isNegative ? -num : num;

    let reversed = 0;

    while (num !== 0) {
        reversed = reversed * 10 + (num % 10);
        num = (num / 10) | 0;
    }
    return isNegative ? -reversed : reversed;
}

// console.log(reversedNumber(-123));

// Q5. Write a function that checks whether two strings are anagrams or not?
// An anagram is a word formed by rearranging the letters of another word.

function areAnagrams(str1, str2) {
    // Step 1: Split the strings into arrays of characters
    // Step 2: Sort the chracters in each array
    const sortedStr1 = str1.split("").sort().join("");
    const sortedStr2 = str2.split("").sort().join("");

    // Step 3: Compare the sorted strings
    return sortedStr1 === sortedStr2;
}

// Q6. Remove Dublicates from an array

function removeDublicates(arr) {
    let uniqueList = [];

    for (let i = 0; i < arr.length; i++) {
        if (uniqueList.indexOf(arr[i]) === -1) {
            uniqueList.push(arr[i]);
        }
    }

    return uniqueList;
}

// console.log(removeDublicates([1, 2, 3, 4, 4, 5, 6, 6]))

// Find Dublicate Elements in an array

function findDublicates(arr) {
    let dublicates = []

    for (let i = 0; i < arr.length - 1; i++) {
        if (!dublicates.includes(arr[i])) {
            dublicates.push(arr[i])
        }
    }
    return dublicates;
}

console.log(findDublicates([1, 2, 3, 4, 5, 5, 2, 3]))
// Q7. Write a function to count the number of vowels in the word

function countVowels(word) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    let count = 0;

    for (let i = 0; i < word.length; i++) {
        if (vowels.includes(word[i])) {
            count++;
        }
    }

    return count
}

// console.log(countVowels('Hello World'))

// Q8. Write a function to find the highest number in an array

function findLargestNumber(arr) {
    let highestNum = -Infinity

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= highestNum) {
            highestNum = arr[i];
        }
    }

    return highestNum;
}

// console.log(findLargestNumber([15, 2, 3, 4, 5]))



// Q. Second Largest Number
function secondLargest(num) {
    let largest = -Infinity;
    let secondLar = -Infinity;

    for (let i = 0; i < num.length; i++) {
        if (num[i] > largest) {
            secondLar = largest
            largest = num[i]
        }
        else if (num[i] < largest && num[i] > secondLar) {
            secondLar = num[i];
        }
    }

    return secondLar
}
// console.log(secondLargest([1, 2, 3, 4, 5]))

// Q9. Write a function to calculate the factorial of a number.

function factorial(num) {
    if (num == 1) {
        return num;
    }
    let facto = 1

    for (let i = 1; i <= num; i++) {
        facto *= i
    }

    return facto
}

// console.log(factorial(5))

// Q10. Write a function to remove all whitespace characters from string.

function removeSpace(str) {
    return str.replace(/\s/g, "")
}

// console.log(removeSpace("Hello     World.     i am Sanket"))

// Q11. Max and Min 
function maxAndMin(arr) {
    let max = arr[0];
    let min = arr[0];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= max) max = arr[i]
        if (arr[i] <= min) min = arr[i]
    }

    return [max, min]
}

// console.log("Max and Min: ", maxAndMin([111, 2, 3, 4, 5]))

// Q12. How to Find missing elements in a given Array 1 to 10
function missingElements(arr) {
    let minNum = arr.reduce((current, acc) => {
        return current < acc ? current : acc;
    })
    let maxNum = arr.reduce((current, acc) => {
        return current > acc ? current : acc
    })

    let missingNum = [];

    for (let i = minNum; i <= maxNum; i++) {
        if (arr.indexOf(i) === -1) {
            missingNum.push(i);
        }
    }
    return missingNum;
}

// console.log(missingElements([1, 2, 3, 4, 5, 7, 9, 10]))

// Q13. Find even and odd number in an array

function evenOrOdd(arr) {
    const EvenNumber = arr.filter((ele) => {
        return ele % 2 === 0
    })
    let oddNumber = arr.filter((ele) => {
        return ele % 2 === 1
    })

    return { EvenNumber, oddNumber };
}
// console.log(evenOrOdd([1, 2, 3, 4, 5]))

// Q14. Sum of all elements 
function sumOfAllElements(arr) {
    return arr.reduce((acc, curr) => {
        return acc + curr
    })
}

// console.log(sumOfAllElements([1, 2, 3, 4, 5]))

// Q15. how to find fictorial of a given number 
function findTheFactorail(num) {
    if (num == 1 || num === 0) return 1;
    return num * findTheFactorail(num - 1)
}
// console.log(findTheFactorail(4))

// Q16. Find the Prime number 
function IsPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false
        }
    }

    return true
}
// console.log(IsPrime(14))// false
// console.log(IsPrime(13))// true

// Q17. How to merge two arrays
let array1 = [1, 2, 3, 4, 5]
let array2 = [6, 7, 8, 9, 10]

let mergedArray = [...array1, ...array2]
// console.log(mergedArray)

// Q18. Find the Factor of Number
function FactorFind(num) {
    let factor = []
    for (let i = 0; i < num; i++) {
        if (num % i === 0) {
            factor.push(i)
        }
    }
    return factor
}
// console.log(FactorFind(12))