// let Name;
// Name="antor";
// console.log(Name);
// Name=10;
// console.log(Name);

// function multiply(a: number, b: number) {
//   return a * b;
// }

// console.log(multiply(10, 20));

// const Fruit = ["antor", "shojib", "shihab",0];
// Fruit.push("lk");
// Fruit.push(10)
// console.log(Fruit);

// const person={
//     name:'antor',
//     age:10,
//     isCaption: true,
// }

// person.name="antor"

// console.log(person);

// let a: string;
// let b: number;

// a="antor";
// b=18;
// console.log(a,b);

// //  array
// // string array
// let a: string[]=[];
// a.push("antor");
// console.log(a)

// // number array
// let b: number[] = [];
// b.push(10);
// console.log(b);

// //  union array
// const unionarray: (string | number)[] = [];
// unionarray.push("antor");
// unionarray.push(10);

// console.log(unionarray);

// object

// let C: object;
// C = {
//   name: "antor",
//   Roll: 10,
// };

// console.log(C)

// let C: {
//   name: string;
//   roll: number;
//   Adult: boolean;
// };

// C = {
//   name: "anttor",
//   roll: 258145,
//   Adult: true,
// };

// console.log(C);

// dynamic type

// let a: any;
// a="antor";
// a=10;
// console.log(a)

// any type array
// let a: any[] = [];
// a.push("antor");
// a.push(10);
// console.log(a);

// any type of object
// let b:{
//     name:any,
//     roll:any
// }

// b={
//     name:'antor',
//     roll: "eightteen"
// }
// console.log(b);

// function type

// let myfun: Function;
// myfun=()=>{
//     console.log("hello world");
// }

// myfun()

// let myFun=(a: string,b:string)=>{
//     console.log(`hello ${a} ${b}`)
// }

// myFun("antor","roll")

// default value set kora

// let myFun=(a: string, b:string="hello")=>{
//     console.log(`hello ${a} ${b}`)
// };

// myFun("antor")

// aliyas

// type stringNumber = string | number;
// type userType = { name: string; age: number };

// const user = {
//   name: "antor",
//   age: 18,
// };

// const userDetails = (id: stringNumber, user: userType) => {
//   console.log(`user id is ${id}, name is ${user.name}`);
// };

// userDetails(1, user);

// Function Signatures
// let add: (x: number, y: number) => number;
// add = (a: number, b: number) => {
//   return a + b;
// };

// class

// class Player {
//   name: string;
//   age: number;
//   country: string;
//   constructor(n: string, a: number, c: string) {
//     this.name = n;
//     this.age = a;
//     this.country = c;
//   }

//   play() {
//     console.log(
//       `my name is ${this.name}  i am ${this.age} my country ${this.country}`,
//     );
//   }
// }

// const antor = new Player("antor", 18, "bangladesh");
// console.log(antor);

// acess modifyer
// class Player {
//   private name: string;
//   private age: number;
//   readonly country: string;
//   constructor(n: string, a: number, c: string) {
//     this.name = n;
//     this.age = a;
//     this.country = c;
//   }

//   play() {
//     console.log(
//       `my name is ${this.name}  i am ${this.age} my country ${this.country}`,
//     );
//   }
// }

// const antor = new Player("antor", 18, "bangladesh");
// console.log(antor);
// console.log(antor.country);

// interfaches
// interface User {
//   name: string;
//   age: number;
// }

// const user1: User = {
//   name: "Antor",
//   age: 22,
// };

// console.log(user1);

// interfacce function

// interface Add {
//   (a: number, b: number): number;
// }

// const sum: Add = (x, y) => x + y;
// console.log(sum(10,20));

// Object interface

// interface user {
//     name: string;
//     greet: () => string;
// }

// const User: user = {
//     name: "antor",
//     greet() {
//         return "hello";
//     }
// }

// console.log(User.greet());

// generics
// const addId = <
//   T extends {
//     name: string;
//     age: number;
//   },
// >(
//   obj: T,
// ) => {
//   const id = Math.floor(Math.random() * 100);
//   return { ...obj, id };
// };

// const user = addId({
//   name: "antor ",
//   age: 18,
// });

// console.log(user);

// object generics
// interface apiResponce <T>{
//     status: number;
//     type: string;
//     data: T;
// }

// const res: apiResponce <object>={
//     status: 200,
//     type: "good",
//     data: {
//         name: "test"
//     }
// }

// console.log(res);

// enum type

// enum RTYPE { SUCCESS, FAILURE, UNAUTHENTICATED, FORBIDDEN };
// interface apiResponce<T>{
//     status: number;
//     type: RTYPE;
//     data: T;
// }

// const response : apiResponce<string>={
//     status: 200,
//     type: RTYPE.SUCCESS,
//     data: "test"
// }

// console.log(response);

// tuples

// Utility Types
// interface User {
//   name: string;
//   age: number;
// }

// // age na dilao cholba
// const user: Partial<User> = {
//   name: "Antor"
// };
// console.log(user);

// Required<T>

// interface User {
//   name?: string;
//   age?: number;
// }

// // shob deoya lagba
// const user: Required<User> = {
//   name: "Antor",
//   age: 22
// };
// console.log(user);

// interface User {
//   name?: string;
//   age?: number;
// }

// const user: Readonly<User> = {
//   name: "Antor",
//   age: 22,
// };
// //  read only


// কিছু specific property select করে

// interface User {
//   name?: string;
//   age?: number;
// }

// type UserName = Pick<User, "name">;

// const u: UserName = {
//   name: "Antor"
// };

// console.log(u)


// কিছু property বাদ দেয়
// interface User {
//   name?: string;
//   age?: number;
// }

// type UserWithoutAge = Omit<User, "age">;

// const u:UserWithoutAge = {
//   name: "Antor"
// };
// console.log(u);

// key-value object বানাতে use হয়
// type Users = Record<string, number>;

// const data: Users = {
//   a: 1,
//   b: 2
// };
// console.log(data);


// Type Narrowing
// function print(value: string | number) {
//   if (typeof value === "string") {
//     console.log(value.toUpperCase()); // ✅ string
//   } else {
//     console.log(value.toFixed(2)); // ✅ number
//   }
// }

// print("antor")


// instanceof narrowing 
// function logDate(value: Date | string) {
//   if (value instanceof Date) {
//     console.log(value.getFullYear()); // ✅ Date
//   } else {
//     console.log(value.toUpperCase()); // ✅ string
//   }
// }

// logDate("antor")


// type User = { name: string };
// type Admin = { name: string; role: string };

// function check(user: User | Admin) {
//   if ("role" in user) {
//     console.log(user.role); // ✅ Admin
//   } else {
//     console.log(user.name); // ✅ User
//   }
// }

// check({name: "antor", role: "admin"});

// truthy falsey narrowing 
// function printName(name: string | null) {
//   if (name) {
//     console.log(name.toUpperCase()); // ✅ string
//   }
// }

// printName("antor")