//Question 1
console.log("Question 1");
function getEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}
const numbers = [1, 2, 3, 4, 5, 6];
console.log(getEvenNumbers(numbers)); 

//Question 2
console.log("Question 2");
const capitalizeWord = (word) => {
    return word.toUpperCase();
};
console.log(capitalizeWord("hello")); 

//Question 3
console.log("Question 3");
function sumNumbers(nums) {
    return nums.reduce((acc, num) => acc + num, 0);
}
const numbersToSum = [2, 4, 6];
console.log(sumNumbers(numbersToSum));

//Question 4
console.log("Question 4");
const cubeNumbers = (nums) => {
    return nums.map(num => num ** 3);
};
const numbersToCube = [1, 2, 3];
console.log(cubeNumbers(numbersToCube)); 

//Question 5
console.log("Question 5");
function checkWord (word) {
    return word.includes("js");
}
console.log(checkWord("javascript")); 

//Question 6
console.log("Question 6");
const convertToNumber = (str) => {
    return parseInt(str);
};
console.log(convertToNumber("123"));

//Question 7
console.log("Question 7");
function findNamesLongerThan(names, length) {
    return names.filter(name => name.length > length);
}
const namesList = ["Ada", "Chinedu", "Mary", "Emeka"];
console.log(findNamesLongerThan(namesList, 4));

//Question 8
console.log("Question 8");
const reverseText = (text) => {
    return text.split("").reverse().join("");
};
console.log(reverseText("hello"));

//Question 9
console.log("Question 9");
function roundNumbers(nums) {
    return nums.map(num => Math.round(num));
}
const numbersToRound = [2.3, 4.8, 5.1];
console.log(roundNumbers(numbersToRound));

const getPassedScores = (scores) => {
    return scores.filter(score => score >= 50);
};
const scoresList = [30, 55, 70, 40, 90];
console.log(getPassedScores(scoresList));
queueMicrotask