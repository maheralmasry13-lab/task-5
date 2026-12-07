// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

let x="javascript"
if(typeof(x)==="string"){
    let reversed=""
    for(let i=x.length-1;i>=0;i--)
        reversed+=x[i]
    console.log(reversed)
}
else console.log("Please Enter a String")


// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false


let y="abccbba"
if(typeof(y)==="string"){
    let isPalindrome=true
    for(let i=0;i<y.length/2;i++)
        if(y[i]!=y[y.length-1-i]){
            isPalindrome=false
            break
        }
    console.log(isPalindrome)
}
else console.log("Please Enter a String")


// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

let a=[1,5,3,9,2]
let max=a[0]
for(let i=1;i<a.length;i++)
    if(a[i]>max)
        max=a[i]
console.log(max)


// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

let fact=5
if(typeof(fact)==="number"&&fact%1===0&&fact>=0){
    if(fact===0)
        fact=1
    else
        for(let i=fact-1;i>0;i--)
            fact*=i
    console.log(fact)
}
else console.log("Please Enter a positive Integer")



// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)


let prime=7
if(typeof(prime)==="number"&&prime%1===0&&prime>=0){
let isPrime=true
if(prime<2)
    isPrime=false
else
    for(let i=2;i<=Math.sqrt(prime);i++)
        if(prime%i==0){
            isPrime=false
            break
        }
console.log(isPrime)
}


// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

let repeatArr=[1,2,2,3,4,4,5]
let noRepeatArr=[]
for(let i=0;i<repeatArr.length;i++){
    let noRepeat=true
    for(let j=0;j<noRepeatArr.length;j++)
        if(repeatArr[i]===noRepeatArr[j]){
            noRepeat=false
            break
        }
    if(noRepeat)
        noRepeatArr.push(repeatArr[i])
}
console.log(noRepeatArr)


// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

let numbers=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100]

for(let i=1;i<=100;i++){
    let isMissing=true
    for(let j=0;j<numbers.length;j++){
        if(numbers[j]===i){
            isMissing=false
            break
        }
    }
    if(isMissing){
        console.log(i)
        break
    }
}


// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"


let temp="hello world from javascript"
if(typeof(temp)==="string"){
    let up="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let small="abcdefghijklmnopqrstuvwxyz"
    let cap=""
    if(temp[0]>='a'&&temp[0]<='z')
        for(let i=0;i<26;i++){
            if(temp[0]===small[i]){
                cap+=up[i]
                break
            }
        }
    else cap+=temp[0]
    for(let i=1;i<temp.length;i++){
        cap+=temp[i]
        if(temp[i]===" "&& temp[i+1]>='a'&&temp[i+1]<='z'){
            for(let j=0;j<26;j++)
                if(temp[i+1]===small[j]){
                    cap+=up[j]
                    i++
                    break
                }
        }
    }
    console.log(cap)
}
else console.log("Please Enter a String")


// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

let one="listen"
let two="silent"
if(typeof(one)==="string"&&typeof(two)==="string"){
    let up="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let small="abcdefghijklmnopqrstuvwxyz"
    let freq=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
    for(let i=0;i<one.length;i++)
        for(let j=0;j<26;j++)
            if(one[i]===small[j]||one[i]===up[j])
                freq[j]+=1
    for(let i=0;i<two.length;i++)
        for(let j=0;j<26;j++)
            if(two[i]===small[j]||two[i]===up[j])
                freq[j]-=1
    let isAnagram=true
    for(let i=0;i<26;i++)
        if(freq[i]!==0){
            isAnagram=false
            break
        }
    console.log(isAnagram)
}
else console.log("Please Enter a String")


// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]


let whole=[1, 2, 3, 4, 5, 6, 7]
let size=3
if(typeof(size)==="number"&&size%1===0&&size>0){
    let subs=[]
    if(size===whole.length){
        subs=whole
        console.log(subs)
    }
    else{
        let lines=whole.length/size
        if (whole.length%size!==0)
            lines++
        lines-=lines%1
        for(let i=0;i<lines;i++){
            subs.push([])
            for(let j=0;j<size&&i*size+j<whole.length;j++){
                subs[i][j]=whole[i*size+j]
            }
        }
        for(let i=0;i<lines;i++){
            console.log(subs[i])
        }
    }
}
else console.log("Please Enter a positive Integer size")


// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

let nums=[10, 5, 2, 7, 8, 3]
let target=10
if(typeof(target)==="number"&&target%1===0&&target>0){
    let isPair=false
    for(let i=0;i<nums.length;i++){
        for(let j=i+1;j<nums.length;j++){
            if(nums[i]+nums[j]===target){
                console.log([nums[i],nums[j]])
                isPair=true
                break
            }
        }
        if(isPair)
            break
    }
    if(!isPair)
        console.log("No Pair Found")
}
else console.log("Please Enter a positive Integer target")
    

// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

let arr=[1, 2, 3, 4, 5]
let n=2
if(typeof(n)==="number"&&n%1===0&&n>0){
    if(n>arr.length)
        n%=arr.length
    let rotated=[]
    for(let i=n;i<arr.length;i++)
        rotated.push(arr[i])
    for(let i=0;i<n;i++)
        rotated.push(arr[i])
    console.log(rotated)
}
else console.log("Please Enter a positive Integer")


// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

let arr1=[1, 2, 3, 4]
let arr2=[3, 4, 5, 6]
let intersection=[]
for(let i=0;i<arr1.length;i++){
    for(let j=0;j<arr2.length;j++){
        if(arr1[i]===arr2[j]){
            let isPresent=false
            for(let k=0;k<intersection.length;k++){
                if(arr1[i]===intersection[k])
                    isPresent=true
                    break
            }
            if(!isPresent)
                intersection.push(arr1[i])
        }
    }
}
console.log(intersection)


// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

let word="hello"
if(typeof(word)==="string"){
    let up="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let small="abcdefghijklmnopqrstuvwxyz"
    let freq=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
    for(let i=0;i<word.length;i++)
        for(let j=0;j<26;j++)
            if(word[i]===small[j]||word[i]===up[j])
                freq[j]+=1
    for(let i=0;i<26;i++){
        if(freq[i]!==0)
            console.log(small[i]+": "+freq[i])
    }
}
else console.log("Please Enter a String")


// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flattenArray(nestedArray,flatArray){
    for (let i = 0; i < nestedArray.length; i++) {
        if (typeof nestedArray[i] === "object" && nestedArray[i] !== null) {
            flattenArray(nestedArray[i],flatArray);
        } else {
            flatArray.push(nestedArray[i]);
        }
    }
}

let nested=[1, [2, 3], [4, [5, 6]]]
let flat=[]
flattenArray(nested,flat)
console.log(flat)


// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

let sentence="   The   quick    brown    fox    jumped   over   the   lazy   dog   "
if(typeof(sentence)==="string"){
    let longest=""
    let word=""
    for(let i=0;i<sentence.length;i++){
        if(sentence[i]===" "||i===sentence.length-1){
            if(i===sentence.length-1)
                word+=sentence[i]
            if(word.length>longest.length)
                longest=word
        }
        else{
            if(i===0||sentence[i-1]===" ")
                word=""
            word+=sentence[i]
        }
    }
    console.log(longest)
}
else console.log("Please Enter a String")


// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

let freqArr=[1, 2, 3, 2, 2, 4, 5, 2]
let mostFreq=freqArr[0]
let maxCount=0
for(let i=0;i<freqArr.length;i++){
    let count=0
    for(let j=i;j<freqArr.length;j++){
        if(freqArr[i]===freqArr[j])
            count++
    }
    if(count>maxCount){
        maxCount=count
        mostFreq=freqArr[i]
    }
}
console.log(mostFreq)


// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

let people=[{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
for(let i=1;i<people.length;i++){
    let j=i-1
    while(j>=0 && people[j].age>people[j+1].age){
        let temp=people[j]
        people[j]=people[j+1]
        people[j+1]=temp
        j--
    }
}
console.log(people)


// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

let string="swiss"
if(typeof(string)==="string"){
    let noRepeat=null
    for(let i=0;i<string.length;i++){
        let isRepeat=false
        for(let j=0;j<string.length;j++){
            if(i!==j && string[i]===string[j]){
                isRepeat=true
                break
            }
        }
        if(!isRepeat){
            noRepeat=string[i]
            break
        }
    }
    console.log(noRepeat)
}
else console.log("Please Enter a String")


// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

let array1=[1, 2, 3]
let array2=[3, 4, 5]
let symDiff=[]
for(let i=0;i<array1.length;i++){
    let isPresent=false
    for(let j=0;j<array2.length;j++){
        if(array1[i]===array2[j]){
            isPresent=true
            break
        }
    }
    if(!isPresent)
        symDiff.push(array1[i])
}
for(let i=0;i<array2.length;i++){
    let isPresent=false
    for(let j=0;j<array1.length;j++){
        if(array2[i]===array1[j]){
            isPresent=true
            break
        }
    }
    if(!isPresent)
        symDiff.push(array2[i])
}
console.log(symDiff)