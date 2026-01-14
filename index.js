// //1-masala
// function rerrange(arr){
//     arr.sort((a, b) => a - b); 
//     let result = []
//     while (arr.length) {
//         result.push(arr.pop())
//         if (arr.length) {
//             result.push(arr.shift()) 
//         }
//     }
//     return result
// }

// console.log(rerrange([3,1,4,1,5,9,2]));

//2-masala



// //3-masala
// function findLongestWord(arr) {
//     let longest = "";

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i].length > longest.length) {
//             longest = arr[i];
//         }
//     }

//     return longest;
// }

// console.log(findLongestWord(["apple", "banana", "grape fruit", "kivi"]));

// //4-masala
// function multiString(str, n){
//     let result = ""
//     for (let i = 0; i < n; i++){
//         result += str
//     }
//     return result
// }
// console.log(multiString("salom",3));

// // 5-masala
// function findCommonElements(arr1, arr2) {
//     let result = []
//     for (let i = 0; i < arr1.length; i++) {
//         for (let j = 0; j < arr2.length; j++) {
//             if (arr1[i] === arr2[j] && !result.includes(arr1[i])) {
//                 result.push(arr1[i])
//             }
//         }
//     }
//     return result
// }
// console.log(findCommonElements([1,2,3,4,5], [3,4,5,6,7]));

