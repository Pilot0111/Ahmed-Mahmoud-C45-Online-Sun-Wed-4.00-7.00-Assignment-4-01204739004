// Bonus (2 Grades)
// How to deliver the bonus?
// 1- Solve the problem Longest Common Prefix on LeetCode
// 2- Inside your assignment folder, create a SEPARATE FILE and name it “bonus.js”
// 3- Copy the code that you have submitted on the website inside ”bonus.js” file

// Write a function to find the longest common prefix string amongst an array of strings.
// If there is no common prefix, return an empty string "".

// Example 1:
// Input: strs = ["flower","flow","flight"]
// Output: "fl"

// Example 2:
// Input: strs = ["dog","racecar","car"]
// Output: ""
// Explanation: There is no common prefix among the input strings.

/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
  if (strs.length === 0) return "";
  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    while (strs[i].indexOf(prefix) !== 0) {
      // prefix = prefix.substring(0, prefix.length - 1);
         prefix = prefix.slice(0, -1);
      if (prefix === "") return (`""`); 
    }
  }
  return `"${prefix}"`;
};

console.log("Test 1: ",longestCommonPrefix(["flower", "flow", "flight"]));
console.log("Test 2: ",longestCommonPrefix(["dog", "racecar", "car"]));
//---------------------------------End-------------------------------------------//
