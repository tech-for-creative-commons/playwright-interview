// Problem: Reverse each word individually in a sentence 
// without changing word positions.

function reverseEachWord(sentence: string): string {
  return sentence
    .split(" ")
    .map((word) => {
      let reversed = "";
      for (let i = word.length - 1; i >= 0; i--) {
        reversed += word[i];
      }
      return reversed;
    })
    .join(" ");
}

console.log(reverseEachWord("Playwright TypeScript Automation"));
// Output: "thgirwyalP tpircSepyT noitamotuA"

