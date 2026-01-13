//deep copy and shallow copy in javascript

// Shallow Copy
// let arr = [1, 2, 3, 4, 5]
// const arr2 = arr; // Shallow copy using assignment
// arr2[0] = 10;

// console.log("Shallow Copy:");
// console.log("Original Array:", arr); // Output: [10, 2, 3, 4, 5]
// console.log("Copied Array:", arr2); // Output: [10, 2, 3, 4, 5]

//deep copy
// let array = [1, 2, 3, 4, 5]
// const array2 = [...array]; // Deep copy using spread operator
// array2[0] = 10; 
// console.log("Deep Copy:");
// console.log("Original Array:", array); // Output: [1, 2, 3, 4, 5]
// console.log("Copied Array:", array2); // Output: [10, 2, 3, 4, 5]

// const greet =  {
//     name: "Bimal",
//     age: 22,
//     fullName: function(){
//         return `Hello, My name is ${this.name} and I am ${this.age} years old.`
//     }
// }
// console.log(greet.fullName());

// var twoSum = function(nums, target) {  //n2 time complexity
//     for(let i=0; i<nums.length; i++){
//         for(let j=i+1; j<nums.length; j++){
//             if(nums[i] + nums[j] === target){
//                 return [i, j]
//             }
//         }
// }
// }
// const res = twoSum([2,7,11,15], 9)
// console.log("res", res)

// var twoSum = function(nums, target){ //n time complexity
//     let obj = {};
//     for(let i=0; i<nums.length; i++){
//         let rem = target-nums[i]
//         if(obj[rem]!=undefined){
//             return [obj[rem], i]
//         }
//         obj[nums[i]] = i;
//     }
// }
// console.log(twoSum([2,7,11,15], 9))

// two pointer approach for sorted array
// var twoSum = function(nums, target){ //time complexity n space complexity 1
//     console.log(nums)
//     let left =0;
//     let right = nums.length-1;
//     while(left<right){
//         let sum = nums[left]+ nums[right];
//         if(sum==target){
//             return [left, right];
//         }
//         else if(sum<target){
//             left++
//         }
//         else{
//             right--
//         }
//     }
//     return [];
// }
// console.log(twoSum([1,4,2,3,6,5], 9))

//#2 add 2 numbers problem

// function ListNode(val, next = null) {
//   this.val = val;
//   this.next = next;
// }

// var addTwoNumbers = function (l1, l2) {
//   let dummy = new ListNode(0);
//   let curr = dummy;
//   let carry = 0;

//   while (l1 !== null || l2 !== null || carry > 0) {
//     let sum = carry; // FIX: declare sum

//     if (l1 !== null) {
//       sum += l1.val;
//       l1 = l1.next;
//     }

//     if (l2 !== null) {
//       sum += l2.val;
//       l2 = l2.next;
//     }

//     carry = Math.floor(sum / 10);
//     curr.next = new ListNode(sum % 10);
//     curr = curr.next;
//   }

//   return dummy.next;
// };
// // Example usage:
// let l1 = new ListNode(2, new ListNode(4, new ListNode(3)));
// let l2 = new ListNode(5, new ListNode(6, new ListNode(4)));
// let result = addTwoNumbers(l1, l2);
// console.log(result)


//reverse string problem
// var reverseString = function(s){
//    s = s.split("");
//    for(let i=0, j=s.length-1; i<s.length/2; i++, j--){
//     let temp = s[i];
//     s[i] = s[j];
//     s[j] = temp;
//    }
//    return s.join("");
// }
// console.log(reverseString("Bimal")) //output: "lamib" 

//palindrome string problem
// var palindromeString = function(s){
//    ss = s.split("").reverse().join("");
//    return s==ss
// }
// console.log(palindromeString("madam")) //output: true
// console.log(palindromeString("hello")) //output: false

// var palindrome = function(s){
//         let left =0;
//         let right=s.length-1;
//         let isPalindrome=true;
//         while(left<right){
//             if(s[left]!=s[right]){
//                 isPalindrome=false;
//                 break;
//             }
//             left++;
//             right--;
//         }
//         return isPalindrome;
// }

// console.log(palindrome("hello"))

//remove duplicates from array
// var removeDuplicates = function(nums){
//     let unique = new Set(nums);
//     return Array.from(unique);
// }
// console.log(removeDuplicates([1,1,2,2,3,4,4,5])) //output: [1,2,3,4,5]

// #2 using filter method 
// var removeDuplicates = function(nums){
//     return nums.filter((item, index, self) => self.indexOf(item) ===index)
// }
// console.log(removeDuplicates([1,1,2,3,4,4,5]))

// #3 using two pointer approach
// var removeDuplicates = function(nums){
//     for(let i=0; i<nums.length; i++){
//         for(let j=i+1; j<nums.length; j++){
//             if(nums[i]==nums[j]){
//                 nums.splice(j, 1);
//                 j--; // Adjust index after removal
//             }
//     }
//     }
//     return nums;
// }
// console.log(removeDuplicates([1,1,2,2,3,4,4,5])) //output: [1,2,3,4,5]

// #4 using new array and includes method
// var removeDuplicates = function(nums){
//     let newArr = [];
//     for(let i=0; i<nums.length; i++){
//         if(!newArr.includes(nums[i])){
//             newArr.push(nums[i]);
//         }
//     }
//     return newArr;
// }
// console.log(removeDuplicates([1,1,2,2,3,4,4,5])) //output: [1,2,3,4,5]


// Longest substring without repeating characters
// var lengthOfLongestSubstring = function(s) {
//     let freq = new Array(256).fill(0);
//     let left = 0;
//     let maxLen = 0;

//     for (let right = 0; right < s.length; right++) {
//         let idx = s.charCodeAt(right);
//         freq[idx]++;

//         while (freq[idx] > 1) {
//             freq[s.charCodeAt(left)]--;
//             left++;
//         }

//         maxLen = Math.max(maxLen, right - left + 1);
//     }

//     return maxLen;
// };
// console.log(lengthOfLongestSubstring("abcabcbb")) //output: 3


//valid anagram
// var isAnagram = function(s, t) {
//    if(s.length != t.length) return false;

//    let charCount = new Array(26).fill(0);
//    for(let i=0; i<s.length; i++){
//     charCount[s.charCodeAt(i)-97]++;
//     charCount[t.charCodeAt(i)-97]--;
//    }
//    for (let count of charCount){
//     if(count!=0) return false;
//    }
//    return true;
// };
// console.log(isAnagram("anagram", "nagaram")) //output: true
// console.log(isAnagram("rat", "car")) //output: false

//first unique character in a string
var firstUniqChar = function(s) {
   let charCount = new Array(26).fill(0);
   for(let i=0; i<s.length; i++){
      charCount[s.charCodeAt(i)-97]++;
   }
   for(let i=0; i<s.length; i++){
      if(charCount[s.charCodeAt(i)-97]==1){
         return i;
      }
   }
   return -1;
};
console.log(firstUniqChar("leetcode")) //output: 0
console.log(firstUniqChar("loveleetcode")) //output: 2