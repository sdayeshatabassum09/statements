let name = prompt("Enter Employee Name:");
let age = prompt("Enter Employee Age:");
let department = prompt("Enter Employee Department:");
let salary = Number(prompt("Enter Employee Salary:"));
let employee = {
    name: "Ayesha",
    age: 23,
    department: "it",
    salary: 5000
};
console.log("Employee Details");
console.log("Name :", employee.name);
console.log("Age :", employee.age);
console.log("Department :", employee.department);
console.log("Salary :", employee.salary);
if (employee.salary > 30000) {
    console.log("Eligible for Bonus");
} else {
    console.log("Not Eligible");
}


let productName = prompt("Enter Product Name:");
let productPrice = Number(prompt("Enter Product Price:"));
let quantity = Number(prompt("Enter Quantity:"));
let totalBill = productPrice * quantity;
let finalAmount;
if (totalBill > 5000) {
    let discount = totalBill * 0.10;
    finalAmount = totalBill - discount;
} else {
    finalAmount = totalBill;
}
console.log("Product Name :", productName);
console.log("Product Price :", productPrice);
console.log("Quantity :", quantity);
console.log("Total Bill :", totalBill);
console.log("Final Amount :", finalAmount);



let studentName = prompt("Enter Student Name:");
let marks = Number(prompt("Enter Marks:"));
console.log("Student Name :", studentName);
console.log("Marks :", marks);
if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}


let userName = prompt("Enter User Name:");
let balance = Number(prompt("Enter Account Balance:"));
let withdrawalAmount = Number(prompt("Enter Withdrawal Amount:"));
console.log("User Name :", userName);
console.log("Account Balance :", balance);
console.log("Withdrawal Amount :", withdrawalAmount);
if (withdrawalAmount <= balance) {
    console.log("Transaction Successful");
} else {
    console.log("Insufficient Balance");
}


let username = "admin";
let password = "12345";
let userName1 = prompt("Enter Username1:");
let userPassword = prompt("Enter Password:");
if (userName === username && userPassword === password) {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}


let foodItems = [
    "Biryani",
    "Pizza",
    "Burger",
    "Dosa",
    "Fried Rice",
    "Shawarma",
    "Pasta",
    "Ice Cream"
];

console.log("First Item :", foodItems[0]);
console.log("Last Item :", foodItems[foodItems.length - 1]);
console.log("Total Number of Items :", foodItems.length);

for (let item of foodItems) {
    console.log(item);
}


let employee1 = {
    name: "Ayesha",
    age: 23,
    department: "IT",
    salary: 50000,
    experience: "2 Years"
};
for (let key in employee1) {
    console.log(key + " : " + employee1[key]);
}


let signal = prompt("Enter Signal Color:");
switch (signal) {
    case "Red":
        console.log("Stop");
        break;

    case "Yellow":
        console.log("Ready");
        break;

    case "Green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}



let age1 = Number(prompt("Enter Your Age:"));
if (age >= 0 && age <= 12) {
    console.log("Child");
} else if (age >= 13 && age <= 19) {
    console.log("Teenager");
} else if (age >= 20 && age <= 59) {
    console.log("Adult");
} else if (age >= 60) {
    console.log("Senior Citizen");
} else {
    console.log("Invalid Age");
}


let employeeName = prompt("Enter Employee Name:");
let attendance = prompt("Enter Attendance (Present/Absent):");
let result = attendance === "Present"
    ? "Welcome " + employeeName + " Attendance: Present"
    : "Attendance: Absent";
console.log(result);