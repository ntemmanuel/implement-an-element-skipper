function dropElements(arr, func) {
  // Find the position where the condition is first met
  const index = arr.findIndex(func);

  // If found, return everything from that index forward; else return empty
  return index === -1 ? [] : arr.slice(index);
}

// Example usage:
console.log(dropElements([1, 2, 3, 9, 2], (n) => n > 2));
// Output: [3, 9, 2]
