// // console.log("Hello world");
// // Primitive /Value Types

// let x="educosys";
// console.log(x);
// console.log(typeof(x));
// x=6;
// console.log(x);
// console.log(typeof(x));
// // Number
// let y=1;
// console.log(y);
// console.log(typeof(y));

// let z=1.4;
// console.log(z);
// console.log(typeof(z));
// // Boolen
// let a=true;
// console.log(a);
// console.log(typeof(a));

// let b;
// console.log(b);
// console.log(typeof(b));

// Reference Types-Objects,Arrays,Functions,Date

// let course={
//     title:"JavaScript",
//     author:"educosys",
//     price:1000
// };
// console.log(course);
// console.log(typeof(course));
// console.log(course.title);
// // console.log(course[0]);
// console.log(course["title"]);
// Reference Types -Objects,Arrays,Functions
// let x="Sanjana";
// let y=x;
// // Y remain sanjana just x changes
// x="Educosys";

// console.log(x);
// console.log(y);

// let p={name:"Sanjana"};
// let q=p;
// p.name="Educosys";
// console.log(p);
// console.log(q);
// Reference Object,Array
// let courses=['hld','lld','dsa'];

// console.log(courses[0]);
// console.log(courses[1]);
// console.log(courses[2]);
// console.log(courses[3]);
// courses[0]="hadoop";
// console.log(courses[0]);
// Functions
// Execution Context
// 1.memory phase-variable enviornment
// 2.code phase- thread of executuion 
// createCourse("dsa");
// console.log(a)
// function createCourse(coursename){
//     console.log('creating'+ coursename);
// }
// var a=10;
// console.log(a)
// createCourse("lld");

// Hoisting

// console.log(a);
// var a=10;
// console.log(window.a);

// console.log(a);
// var a=10;
// console.log(this.a);


// {
// let a=10;
// const b=20;
// var c=30;
// console.log(a);
// console.log(b);
// // console.log(c);
// }
// console.log(c);
function hello(){
    // let x=10;
    console.log(x);
}
let x=100;
hello();