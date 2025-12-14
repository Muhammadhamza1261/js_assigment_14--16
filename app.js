// chapter 14____16

// -----------Q1-------

// var studentsName = [""]

// --------Q2---------

// var studentnameobj= newarray("");


// ------Q3-------
 
// var stringsarray=["Hamza" , "Haze" , "Ali"  , "saif"] 


// -----Q4------

// var numaArray=[ 10 , 20 , 30 , 40 ]

// --------Q5-------

// var booleanArray= [ture , false , true , false]

// --------Q6--------

// var mixedArray=["Hamza" , 11 , True , 5.5]

// ---------Q7-------


// var Qualifications=["SSC", "HSC", "BCS"," BS","BCOM", "M" , "Mbbs", "Phd"]

// console.log("Qualifications");
// console.log("1)" + Qualifications[0]);
// console.log("1)" + Qualifications[1]);
// console.log("2)" + Qualifications[2]);
// console.log("3)" + Qualifications[3]);
// console.log("4)" + Qualifications[4]);
// console.log("5)" + Qualifications[5]);
// console.log("6)" + Qualifications[6]);
// console.log();("7)" + Qualifications[7]);

// ------Q8------

// var student__Name = ["Hamza" ,"Umar" ,"Ali"]
// var students_percentage=[64 , 46 , 97]
 
// console.log("score of" + student__Name [0] + " 320 " + "." + " Percentage : "+ students_percentage[0]+ "%");
// console.log("score of" + student__Name [1] + " 230 " + "." + " Percentage : "+ students_percentage[1]+ "%");
// console.log("score of" + student__Name [2] + " 480 " + "." + " Percentage : "+ students_percentage[2]+ "%");

// ---------Q9--------------


// var colors=["yelllow", "blue" ,"greeen"]
// console.log("Array before");
// console.log(colors);

// ------A------

// var user_color= prompt("Enter your desire color")
// colors.unshift(user_color)
// console.log("your color has been added to start of arry" + colors);


// ------b---------

// var user_color= prompt("which color you want color")
// colors.push(user_color)
// console.log("your color has been added to start of arry" + colors);

// -----c---------

// colors.unshift("purple","orange");
// console.log("two more colors have been Added at start of Array : "  + "\n"+ colors)

// --------D---------------

// colors.shift(0)
// console.log("first color is been deleted from array");
// console.log(colors)

// --------E---------------

// colors.pop(0)
// console.log("last color is been deleted from array");
// console.log(colors)

// --------F---------------
// var user_index = prompt("Enter the index Number to be added!")
// var user_Color = prompt("Enter the Desire color please!")
// colors[user_index] = user_Color;
// console.log("Your color has been added at Index " + user_index +" and color name : " +
// user_Color)
// console.log(colors);

// --------G---------------
// var user_index = prompt("Enter the index Number of item to be deleted!")
// var user_count = prompt("Enter the Numeber of item to be deleted!")

// colors.splice(user_index,user_count)
// console.log(colors)


// ---------------------QUESTION (10)---------------------------------------

// var student_score = [320,230,480,120]
// console.log(student_score)
// var sort_student_score = student_score.sort();
// console.log( sort_student_score)

// ---------------------QUESTION (11)---------------------------------------

// var cites  = ["Karachi","Lahore","Islamabad","Quetta","Peshawar"];
// var selected_cites = cites.slice(2,4)
// console.log("Selected cites list:")
// console.log(selected_cites)

// ---------------------QUESTION (12)---------------------------------------

// var arr = ["This ", " is ", " my ", " cat"];
// console.log(arr);
// var joined_arr = arr.join(' ');
// console.log(joined_arr);

// ---------------------QUESTION (13)---------------------------------------

// var colors = [];
// colors.push("red");
// console.log("These color are added : "+colors)
// colors.push("green");
// console.log("These color are added : "+colors)
// colors.push("blue");
// console.log("These color are added : "+colors)


// console.log("out : "+colors.shift())
// console.log("out : "+colors.shift())
// console.log("out : "+colors.shift())



// ---------------------QUESTION (14)---------------------------------------
 
// var colors = [];
// colors.push("red");
// console.log("These color are added : "+colors)
// colors.push("green");
// console.log("These color are added : "+colors)
// colors.push("blue");
// console.log("These color are added : "+colors)


// console.log("out : "+colors.pop())
// console.log("out : "+colors.pop())
// console.log("out : "+colors.pop())


// ---------------------QUESTION (15)---------------------------------------

var phone_manufacturers = ["apple","samsung","motorola","nokia","sony","haier"]
document.write("<select>")
document.write("<option>" + phone_manufacturers[0] + "</option>")
document.write("<option>" + phone_manufacturers[1] + "</option>")
document.write("<option>" + phone_manufacturers[2] + "</option>")
document.write("<option>" + phone_manufacturers[3] + "</option>")
document.write("<option>" + phone_manufacturers[4] + "</option>")
document.write("<option>" + phone_manufacturers[5] + "</option>")
document.write("</select>")



