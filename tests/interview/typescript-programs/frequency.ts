function getCharFrequency(str: string): Record<string, number> {
  const freqMap: Record<string, number> = {};
  
  for (const char of str) {
    freqMap[char] = (freqMap[char] || 0) + 1;
  }
  
  return freqMap;
}

console.log(getCharFrequency("playwright")); 
// Output: { p: 1, l: 1, a: 1, y: 1, w: 1, r: 1, i: 1, g: 1, h: 1, t: 1 }
