// Problem: Remove duplicates from a number array and 
// sort it in ascending order manually.

function uniqueAndSort(arr: number[]): number[] {
  const unique: number[] = [];
  
  // Deduplicate
  for (const num of arr) {
    if (!unique.includes(num)) {
      unique.push(num);
    }
  }

  // Bubble Sort
  for (let i = 0; i < unique.length; i++) {
    for (let j = 0; j < unique.length - i - 1; j++) {
      if (unique[j] > unique[j + 1]) {
        [unique[j], unique[j + 1]] = [unique[j + 1], unique[j]];
      }
    }
  }

  return unique;
}
