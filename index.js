// Assignment4
// 1 Part1:Simple CRUD Operations Using Express.js:
// For all the following tasks, you must use the fs module to read and write data from a JSON file (e.g., users.json). Do not store or manage data using arrays. (2 Grades)

const fs = require('fs');
const express = require('express');
const { resolve } = require('path');
const app = express();
const port = 3000;
app.use(express.json());
app.listen(port, () => {
    console.log(`app listening on port ${port}, thanks`);
}); 

// 1.Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)(1 Grades)
// URL: POST /user
app.post('/user', (req, res) => {
    const newUser = req.body; 
    const users = JSON.parse(fs.readFileSync(resolve('users.json')));
    const existingUser = users.find(user => user.email === newUser.email);
    if (existingUser) {
        return res.status(400).json({ error: 'Email already exists' });
    }
    const newId = users.length ? users[users.length - 1].id + 1 : 1;
    const userWithId = { id: newId, ...newUser };
    users.push(userWithId);
    fs.writeFileSync(resolve('users.json'), JSON.stringify(users, null, 2));
    res.status(201).json({ message: "user added successfully.", userWithId });
});

// 2.Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params. (1 Grade)
// Note: Remember to update the corresponding values in the JSON file
// URL: PATCH /user/:id
app.patch('/user/:id', (req, res) => {
    const userId = req.params.id;
    const updatedUser = req.body;
    const users = JSON.parse(fs.readFileSync(resolve('users.json')));
    const user = users.find(user => user.id === Number(userId));
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    user.name = updatedUser.name || user.name;
    user.age = updatedUser.age || user.age;
    user.email = updatedUser.email || user.email;
    fs.writeFileSync(resolve('users.json'), JSON.stringify(users, null, 2));
    res.status(200).json({ message: "user updated successfully.", user });
});
// 3.Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. (1 Grade)
// Note: Remember to delete the user from the file
// URL: DELETE /user{/:id}
app.delete(['/user', '/user/:id'], (req, res) => {
    const userId = req.params.id || req.body.id;
    const users = JSON.parse(fs.readFileSync(resolve('users.json')));
    const userIndex = users.findIndex(user => user.id === Number(userId));
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    const deletedUser = users.splice(userIndex, 1)[0];
    fs.writeFileSync(resolve('users.json'), JSON.stringify(users, null, 2));
    res.status(200).json({ message: "user deleted successfully.", deletedUser });
});
// 4.Create an API that gets a user by their name. The name will be provided as a query parameter. (1 Grade)
// URL: GET /user/getByName
app.get('/user/getByName', (req, res) => {
    const name = req.query.name;
    const users = JSON.parse(fs.readFileSync(resolve('users.json')));
    const user = users.find(user => user.name.toLowerCase() === name.toLowerCase());
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json({ message: "user found successfully.", user });
});
// 5.Create an API that gets all users from the JSON file. (1 Grade)
// URL: GET /user
app.get('/user', (req, res) => {
    const users = JSON.parse(fs.readFileSync(resolve('users.json')));
    res.status(200).json({ message: "users found successfully.", users });
});
//  6.Create an API that filters users by minimum age. (1 Grade)
// URL: GET /user/filter
 
app.get('/user/filter', (req, res) => {
    const minAge = req.query.minAge;
    const users = JSON.parse(fs.readFileSync(resolve('users.json')));
    const filteredUsers = users.filter(user => user.age >= minAge);
    if (filteredUsers.length === 0) {
        return res.status(404).json({ Message: 'No users found' });
    }
    res.status(200).json({ message: "filtered users found successfully.", filteredUsers });
});
// 7.Create an API that gets User by ID. (1 Grade)
// URL: GET /user/:id
// Output:
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;   
    const users = JSON.parse(fs.readFileSync(resolve('users.json')));
    const user = users.find(user => user.id === Number(userId));
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json({ message: "user found successfully.", user });
}); 

app.use((req, res) => {
    res.status(404).json({ error: 'URL not Found' });
});


// Part 2: ERD Diagram (1 Grade)
// Musicana records have decided to store information on musicians who perform on their albums in a database. The company has wisely chosen to hire you as a database designer.
// Each musician that is recorded at Musicana has an ID number,a name, an address (street, city) and a phone number.
// Each instrument that is used in songs recorded at Musicana has a unique name and a musical key (e.g., C, B-flat, E-flat).
// Each album that is recorded at the Musicana label has a unique title, a copyright date, and an album identifier.
// Each song recorded at Musicana has a unique title and an author.
// Each musician may play several instruments, and a given instrument may be played by several musicians.
// Each album has a number of songs on it, but no song may appear on more than one album.
// Each song is performed by one or more musicians, and a musician may perform a number of songs.
// Each album has exactly one musician who acts as its producer.
// A producer may produce several albums.
 
//Answer is attached as an image in the assignment folder with name part 2 answer - Musicana_ERD.jpg


// Important Notes about postman
// 1. Name the endpoint with a meaningful name like 'Add User', not dummy names.
// 2.Save your changes on each request( ctrl+s ).
// 3.Include the Postman collection link (export your Postman collection ) in the email with your assignment link
//https://pilot0111-4795200.postman.co/workspace/Ahmed-Omar's-Workspace~8fd82c4a-00d4-43f4-8875-b1ff801166c6/collection/47319938-69086b8d-83ba-464b-8c64-e0114f9e7b71?action=share&creator=47319938&active-environment=47319938-2a368f36-debe-4674-becb-e713cacc1244&live=qg5wd1rfxq
