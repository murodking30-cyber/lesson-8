// 1-masala
//function isPalindrome(word) {
 // return word === word.split('').reverse().join('');
//}

//console.log(isPalindrome("level")); 
//console.log(isPalindrome("apple"));

// 2-masala
//function toBinary(num) {
 //   return num.toString(2)
//}
//console.log(toBinary(10));

// 3-masala
//function swapElements (arr, i, j) {
//let newArr=[...arr]
//let temp=newArr[i]
//newArr[i]=newArr[j]
//newArr[j]=temp
//return newArr
//}
//console.log(swapElements([1, 22, 13, 4], 1, 2));

// 4-masala
//function letterFrequency(str) {
//let result={}
//for (let char of str) {
  //  result[char]=(result[char] || 0) +1
//}
//return result
//}
//console.log(letterFrequency("javascrpit"));

// 5-masala
//function isAnagram(a, b) {
//  if (a.length !== b.length) return false;
//  return a.split('').sort().join('') === b.split('').sort().join('');
//}

//console.log(isAnagram("listen", "silent")); 
//console.log(isAnagram("hello", "world")); 

// 6-masala
//function longestUniqueSubstring(str) {
  //    let set = new Set();
 // let left = 0;
 // let maxLen = 0;

  //for (let right = 0; right < str.length; right++) {
  //  while (set.has(str[right])) {
  //    set.delete(str[left]);
  //    left++;
  //  }
  //  set.add(str[right]);
  //  maxLen = Math.max(maxLen, set.size);
 // }

 // return maxLen;
//}

//console.log(longestUniqueSubstring("abcabcbb")); 
//console.log(longestUniqueSubstring("bbbbb")); 

// 7-masala
//function maxSubArraySum(nums) {
 // let maxSum = nums[0];
 // let current = nums[0];

 // for (let i = 1; i < nums.length; i++) {
 //   current = Math.max(nums[i], current + nums[i]);
 //   maxSum = Math.max(maxSum, current);
 // }

 // return maxSum;
//}

//console.log(maxSubArraySum([-2,1,-3,4,-1,2,1,-5,4])); 

// 8-masala
//function findTwoSum(arr, target) {
//  let map = {};

  //for (let num of arr) {
  //  let needed = target - num;
  //  if (map[needed]) {
  //    return [needed, num];
  //  }
  //  map[num] = true;
 // }
//}

//console.log(findTwoSum([2, 7, 11, 15], 9)); 

// 9-masala
//function longestConsecutive(arr) {
//  let set = new Set(arr);
 // let maxLen = 0;

 // for (let num of set) {
  //  if (!set.has(num - 1)) {
  //    let current = num;
   //   let count = 1;

    //  while (set.has(current + 1)) {
    //    current++;
    //    count++;
    //  }
   //   maxLen = Math.max(maxLen, count);
   // }
 // }

 // return maxLen;
//}

//console.log(longestConsecutive([1, 4, 200, 2, 3])); 

// 10-masala
//function sumPositivesAndNegatives(arr) {
//  let positiveSum = 0;
//  let negativeSum = 0;

//  for (let num of arr) {
  //  if (num > 0) positiveSum += num;
  //  else negativeSum += num;
 // }

 // return { positiveSum, negativeSum };
//}

//console.log(sumPositivesAndNegatives([1, -2, 3, -4, 5]));
