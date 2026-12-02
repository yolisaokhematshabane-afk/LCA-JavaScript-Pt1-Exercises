//Create a function that validates user input 

function validate_UserInput(name, Age){
    if ( name.length < 6 || name.length > 13){
       throw new TypeError ("Length must be between 6 and 13")
    }
    
    if ( Age < 18 || Age===18){
       throw new TypeError ("You do not qualify")
    }
 return "user information is valid"
}
 try {
    console.log(validate_UserInput("Yolisa", 20))
 }catch(error){
 console.log("Error", (error.message))
 }


 //Create a function that demonstrates multiple error types 

 function demonstrate_ErrorTypes(){
    //calling something that isn't a function
    try{
    const notAfunction = 22
    notAfunction()
 }
    catch (error){
        console.log(error.name + "-" + error.message)
    }
    //range error
    try{
        const web = new Array(-5)
    } catch(error){
        console.log(error.name +"--", error.message)
        
    }
 }
demonstrate_ErrorTypes()
//Create a collection of helper functions for string manipulation 
// Helper to ensure a value is a non-empty string
function assertValidString(value, fieldName = "input") {
  if (typeof value !== "string") {
    throw new TypeError(`${fieldName} must be a string, received ${typeof value}`);
  }
  if (value.trim().length === 0) {
    throw new Error(`${fieldName} cannot be empty or whitespace only`);
  }
}

const stringHelpers = {
  // 1. Capitalize the first letter of a string
  capitalize(str) {
    assertValidString(str, "str");
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  // 2. Capitalize the first letter of every word (Title Case)
  toTitleCase(str) {
    assertValidString(str, "str");
    return str
      .trim()
      .split(/\s+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  },

  // 3. Reverse a string
  reverse(str) {
    assertValidString(str, "str");
    return str.split("").reverse().join("");
  },

  // 4. Count words in a string
  countWords(str) {
    assertValidString(str, "str");
    return str.trim().split(/\s+/).length;
  },

  // 5. Truncate long text with "..."
  truncate(str, maxLength = 20) {
    assertValidString(str, "str");
    if (typeof maxLength !== "number" || maxLength < 1) {
      throw new RangeError("maxLength must be a number greater than 0");
    }
    if (str.length <= maxLength) {
      return str;
    }
    return str.slice(0, maxLength).trimEnd() + "...";
  }
};
try {
  console.log(stringHelpers.capitalize("hello world"));
  console.log(stringHelpers.toTitleCase("cape town south africa"));
  console.log(stringHelpers.reverse("Yolisa"));
  console.log(stringHelpers.countWords("for what we intend to lose, for what we inted to win")); 
  console.log(stringHelpers.truncate("JavaScript error handling", 10));// 3
} catch (error) {
  console.error(`${error.name}: ${error.message}`);
}

//Create helper functions for array operations
const colors = ["blue", "Red", "Orange", "Yellow", "Purple", "green", "velvet", "brown"]
const withow = colors.filter(f=> f.includes("ow"))
console.log (withow)
