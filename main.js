// ##################################################################################
// 1 the event loop is a loop that looks for finished work and runs it so the server does not freeze

// 2 libuv is a c code library that handles the background work and the event loop for node js

// 3 node js sends slow work to the background when it is done the background sends the result back to the main code

// 4 call stack is for code running now event queue is for code waiting to run event loop moves code from queue to stack

// 5 thread pool is a team of workers for heavy files or math you set its size by changing the uv threadpool size value

// 6 blocking code stops everything non blocking code runs in the background so node js can do other things

// ##################################################################################




const express = require("express");

const { resolve } = require("node:path");

const fs = require("fs");

const app = express();

const port = 3000;

const filePath = resolve(__dirname, "users.json");


// Q1****************************************************

// app.post("/user", (req, res, next) => {
//   req.body = "";

//   req.on("data", (chunk) => {
//     req.body += chunk;
//   });

//   req.on("end", () => {
//     req.body = JSON.parse(req.body);

//     const { name, age, email } = req.body;

//     let users = [];

//     if (fs.existsSync(filePath)) {
//       const fileData = fs.readFileSync(filePath, "utf-8");

//       if (fileData) {
//         users = JSON.parse(fileData);
//       }
//     }

//     const emailExists = users.find((user) => user.email === email);

//     if (emailExists) {
//       return res.json({ message: "Email already exists." });
//     }

//     users.push({ name, age, email });

//     fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//     return res.json({ message: "success" });
//   });
// });

// Q2****************************************************

// app.patch("/user/:id", (req, res, next) => {
//     const id = req.params.id;
    
//     req.body = "";

//     req.on("data", (chunk) => {
//         req.body += chunk;
//     });
    
//     req.on("end", () => {
//         let updatedInfo = {};
//         if (req.body) {
//             updatedInfo = JSON.parse(req.body);
//         }

//         let allUsers = [];
//         if (fs.existsSync(filePath)) {
//             const readData = fs.readFileSync(filePath, "utf-8");
//             if (readData) {
//                 allUsers = JSON.parse(readData);
//             }
//         }

//         const index = allUsers.findIndex((item) => item.id == id);


//         if (index === -1) {
//             return res.json({ message: "ID not found." });
//         }

//         if (updatedInfo.name) allUsers[index].name = updatedInfo.name;
//         if (updatedInfo.age) allUsers[index].age = updatedInfo.age;
//         if (updatedInfo.email) allUsers[index].email = updatedInfo.email;

//         fs.writeFileSync(filePath, JSON.stringify(allUsers, null, 2));

//         return res.json({ message: "updated successfully." });
//     });
// });


// Q3****************************************************




// app.delete("/user/:id", (req, res, next) => {
//     let userId = req.params.id;

//     req.body = "";

//     req.on("data", (chunk) => {
//         req.body += chunk;
//     });

//     req.on("end", () => {
//         let parsedBody = {};
        
//         if (req.body) {
//             try {
//                 parsedBody = JSON.parse(req.body);
//             } catch (error) {
//             }
//         }

//         if (!userId && parsedBody.id) {
//             userId = parsedBody.id;
//         }

//         let users = [];

//         if (fs.existsSync(filePath)) {
//             const fileData = fs.readFileSync(filePath, "utf-8");
//             if (fileData) {
//                 users = JSON.parse(fileData);
//             }
//         }

//         const userIndex = users.findIndex((user) => user.id == userId);

//         if (userIndex === -1) {
//             return res.json({ message: "User ID not found." });
//         }

//         users.splice(userIndex, 1);

//         fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//         return res.json({ message: "User deleted successfully." });
//     });
// });


// Q4****************************************************

// app.get("/user/getByName", (req, res, next) => {
//     const targetName = req.query.name;

//     let allRecords = [];

//     if (fs.existsSync(filePath)) {
//         const storedData = fs.readFileSync(filePath, "utf-8");
//         if (storedData) {
//             allRecords = JSON.parse(storedData);
//         }
//     }

//     const matchedUser = allRecords.find((person) => person.name === targetName);

//     if (!matchedUser) {
//         return res.json({ message: "User name not found." });
//     }

//     return res.json(matchedUser);
// });


// Q5****************************************************

// app.get("/user", (req, res, next) => {
//     let usersCollection = [];

//     if (fs.existsSync(filePath)) {
//         const rawContent = fs.readFileSync(filePath, "utf-8");
//         if (rawContent) {
//             usersCollection = JSON.parse(rawContent);
//         }
//     }

//     return res.json(usersCollection);
// });


// Q6****************************************************

// app.get("/user/filter", (req, res, next) => {
//     const minimumAge = req.query.minAge;

//     let usersData = [];

//     if (fs.existsSync(filePath)) {
//         const fileString = fs.readFileSync(filePath, "utf-8");
//         if (fileString) {
//             usersData = JSON.parse(fileString);
//         }
//     }

//     const matchedResults = usersData.filter((member) => member.age >= minimumAge);

//     if (matchedResults.length === 0) {
//         return res.json({ message: "no user found" });
//     }

//     return res.json(matchedResults);
// });

// Q7****************************************************


// app.get("/user/:id", (req, res, next) => {
//     const requestedId = req.params.id;

//     let allUsersList = [];

//     if (fs.existsSync(filePath)) {
//         const fileContent = fs.readFileSync(filePath, "utf-8");
//         if (fileContent) {
//             allUsersList = JSON.parse(fileContent);
//         }
//     }

//     const foundUser = allUsersList.find((element) => element.id == requestedId);

//     if (!foundUser) {
//         return res.json({ message: "User not found." });
//     }

//     return res.json(foundUser);
// });

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
