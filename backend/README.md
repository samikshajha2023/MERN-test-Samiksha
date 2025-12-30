# Backend Assignment – Node.js / Express

## Project Overview
This backend project contains solutions for the following tasks:

- Task 2.1: Multiple Choice Question (Express basics)  
- Task 2.2: REST API design – Delete user by ID
- Task 2.3: Express server implementation – GET /status route  

The server is built using **Node.js** and **Express**, with organized routes.



## Task 2.1 – Multiple Choice Question

Question:
What does `app.use(express.json())` do in Express?
Answer:Parses JSON request bodies

**Explanation:**  
`express.json()` middleware parses incoming JSON request bodies and makes the data available in `req.body`. This is required for APIs that accept JSON input.



## Task 2.2 – API Design (Delete User by ID)

HTTP Method:DELETE  
Route: `/users/:id`  

### Sample Request


Question: In MongoDB, what is a document?
Answer: JSON-like data structure
Explanation:
A document is the basic unit of data in MongoDB. It is a JSON-like object consisting of key-value pairs. It is similar to a row in a relational database but allows flexible schema.