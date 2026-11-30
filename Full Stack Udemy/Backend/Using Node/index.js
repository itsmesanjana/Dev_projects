// console.log("hello from Node")
const fs=require("fs");

// fs.writeFile("msg.txt","Hello From NOdeJS!",(err)=>{
//     if (err) throw err;
//     console.log("File created");
// });

fs.readFile("./msg.txt","utf8",(err,data)=>{
    if (err) throw err;
    console.log(data);
});