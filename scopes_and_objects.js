// Create a global variable called globalCount 
 let globalcount = 15
console.log("initial globalcount", globalcount)
 //Create a function that demonstrates local scope 
 function localscope(){
    let localCount = 10
    console.log("inside localscope - localCount:", localCount)
 }
 localscope()
 // Create a function that tries to modify both variables
 function modify_variables(count){
       return count + 10
 }
 function localscope(){
   let localCount = 10
   let globalcount = 8
   globalcount = modify_variables(globalcount)
  localCount = modify_variables(localCount)
   console.log(localCount)
   console.log(globalcount)
 }
 localscope()

let name = "Yolisa"
let course ="Programming"
let grade = "Advanced"

 function student_Constructor(name, course, grade){
   this.name = name;
   this.course = course
   this.grade = grade

   this.getSummary = function (){
      return `NAME: ${this.name} 
Course: ${this.course} 
grade: ${this.grade}`
   }

 }
const student =new student_Constructor(name, course, grade);
console.log(student.getSummary())
 
/// TODO: Create several student instances
const student_1 = new student_Constructor ("Thabo", "Cybersecurity analyst", "Junior")
const student_2 = new student_Constructor ("Vinny", "Ethical hacking", "basics")
const student_3 = new student_Constructor ("Van Wyk", "Data Science", "Introduction")
const student_4 = new student_Constructor ("Occur", "Robotics", "N4")

console.log(student_1.getSummary());
console.log(student_2.getSummary());
console.log(student_3.getSummary());
console.log(student_4.getSummary());

// Create an object literal with nested properties
const AcademyProgramme = {
   programName: "Life Choice Academy Coding",
   location: "Lansdowne, Cape Town",
   cohortDetail:{
   track: "Full Stack Foundation",
   duration: "12months",
   coordinator:{
      name: "Matthew",
      Channel: "Slack"
   }
} 
}
console.log("AcademyProgramme", AcademyProgramme)
console.log("coordinator name:", AcademyProgramme.cohortDetail.coordinator.name)