'use strict';

// // ---------- Shared Dataset (reuse across tasks) ----------
const student = {
  name: "Amina",
  age: 19,
  contact: {
    email: "amina@example.com",
    phones: ["+201100000000", "+201122233344"]
  },
  favorites: {
    colors: ["red", "green", "blue"],
    books: [
      { title: "Eloquent JavaScript", authors: ["Marijn Haverbeke"] },
      { title: "You Don't Know JS", authors: ["Kyle Simpson"] }
    ]
  }
};

const classroom = {
  courseName: "Intro to JavaScript",
  batches: [
    {
      id: "AUG",
      students: [
        { id: "s1", name: "Amina", scores: [10, 15, 20] },
        { id: "s2", name: "Omar", scores: [12, 18, 17] }
      ]
    },
    {
      id: "SEP",
      students: [
        { id: "s3", name: "Sara", scores: [20, 19, 18] }
      ]
    }
  ],
  materials: ["console", "strings", "arrays", "objects"]
};

// Helper for visual separation of outputs
// function hr(title) {
//   console.log("\\n----- " + title + " -----");
// }
// Log the course name from `classroom`.
console.log(classroom.courseName);
console.log(student)
console.log(student.contact)
console.log(student.contact.phones.length)
console.log(classroom.materials)

//= 5
console.log(2 + 3);

//2 is string .. = 23
console.log("2" + 3);

//3 is string .. = 23
console.log(2 + "3");

//2 and 3 are string
console.log("2" + "3");

//2+3 = 5 ,, 5 + 5 string = 55 
console.log(2 + 3 + "5");

// 5 string + 2 = 52 ,, 52 string + 3 = 523 concat
console.log("5" + 2 + 3);


const a = "10";
const b = 5;
console.log(a + b)

// console.log(Number(a)+ Number(b))

// 9) Log Amina’s first phone number.
console.log(student.contact.phones[0]);

// 10) Log the LAST favorite color (no hardcoded index).
console.log(student.favorites.colors.length - 1);

// 11) Log the title of the second favorite book.
console.log(student.favorites.books[1]);

// // 12) From classroom.batches[0], log the name of the second student.
console.log(classroom.batches[0].students[1]);

// 13) Add "purple" to favorite colors, then log the updated array.
/* TODO: push to student.favorites.colors */
student.favorites.colors.push("purple")
console.log(student.favorites.colors);

// Log the first author of the first favorite book.
console.log(student.favorites.books[0].authors[0])

// 15) Log the second score for Omar.
console.log(classroom.batches[0].students[1].scores[1]);

// ========================================================
// E) String methods practice
// ========================================================
// hr("E) String methods");

const phrase = "  JavaScript is Fun and Powerful!  ";

//  19) Trim spaces from the phrase and log the result. (use phrase variable)
console.log(phrase.trim(0));

// //20) Log the phrase in UPPERCASE, then in lowercase. (use phrase variable)
console.log(phrase.toUpperCase());
console.log(phrase.toLowerCase());

// Replace "Fun" with "Awesome" and log the new phrase. (use phrase variable)
console.log(phrase.replace("Fun", "Awesome"));

//  const csv = "Amina,19,amina@example.com";
// /* TODO: split and log csv variable */
console.log(csv.split());

// // F) Small challenge (no loops; indexing only)
// ========================================================
// hr("F) Small challenge (Bounes 50 points)");

// // 26) For each student in AUG, log: "Name — last score: X — contains 'a'? true/false"
// // Use only console logs and indexing (no loops yet).