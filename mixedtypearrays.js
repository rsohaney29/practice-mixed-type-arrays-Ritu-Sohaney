// Task 1: Create the Profile
// Creating a profile array containing the required elements
const userProfile = {
    userName: "John Doe",
    age: 30,
    subscriptionStatus: "Active",
    location: "New York, USA",
    hobbies: ["Reading", "Hiking"]
};

// Task 2: Access and Log Profile Details
// Logging the user's name
console.log("User Name:", userProfile.userName);

// Logging the second hobby from the hobbies array
console.log("Second Hobby:", userProfile.hobbies[1]); // Hiking

// Task 3: Modify the Profile
// Updating the user's age to a new value
userProfile.age = 31;

// Adding a new hobby to the hobbies array
userProfile.hobbies.push("Cooking");

// Task 4: Display the Updated Profile
// Logging the entire updated profile to verify the changes
console.log("Updated User Profile:", userProfile);

