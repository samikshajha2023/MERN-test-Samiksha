# React Assignment – Task 1.1, Task 1.2 & Task 1.3

## Project Overview
This project contains solutions for the following React tasks:
- Task 1.1: Multiple Choice Question (React basics)
- Task 1.2: Fetching data from an API and displaying it in a list
- Task 1.3: Creating a Counter component using React hooks

The project is built using functional components and follows clean and readable coding practices.

---

## Task 1.1 – Multiple Choice Question

### Question
Which React hook is used to manage component state?

a) useEffect  
b) useState  
c) useContext  
d) useReducer  

### Answer
**Correct Answer:** **b) useState**

### Explanation
`useState` is used to manage local component state in functional components. It allows components to store, update, and re-render based on state changes.

---

## Task 1.2 – Users List (Problem Solving)

### Requirement
Fetch user data from an API and display it in a list while handling loading and error states.

### Component Structure
- Created a `UsersList` functional component
- Used separate state variables for:
  - `users` → stores fetched data
  - `loading` → handles loading state
  - `error` → handles error messages

### Lifecycle Method / Hook Used
- Used the `useEffect` hook
- API call is triggered when the component mounts
- Empty dependency array ensures it runs only once (similar to `componentDidMount`)

### Loading and Error Handling
- Displayed a loading message while data is being fetched
- Used `try-catch` to handle API and network errors
- Displayed an error message if the API call fails
- Rendered the user list only when data is successfully fetched

---

## Task 1.3 – Counter Component (Coding)

### Requirement
Create a Counter component with:
- Increment button
- Reset button
- Display current count

### Implementation Details
- Created a `Counter` functional component
- Used the `useState` hook to manage the counter value
- Increment button increases the count by 1
- Reset button sets the count back to 0
- Count updates dynamically on the UI

---

## Technologies Used
- React
- JavaScript (ES6)
- React Hooks (`useState`, `useEffect`)

---

## How to Run the Project
1. Install dependencies:
   ```bash
   npm install
