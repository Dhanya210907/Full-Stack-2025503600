# JavaScript Experiment Lab

## Practical Record / Project Documentation

**Project:** Student Record Explorer

---

## 1. Aim

To design and implement a browser-based application that demonstrates JavaScript functions, arrays, strings, objects, and file handling through student-record management.

## 2. Objectives

- Create reusable functions for calculations and displaying records.
- Store and update student records using arrays.
- Search text using JavaScript string methods.
- Represent student records as JavaScript objects.
- Import and export records using JSON and browser file APIs.
- Publish the application using GitHub Pages.

## 3. Requirements

- A modern web browser
- A text editor
- A GitHub account for publishing the project

The application runs in a browser. It does not require a server, database, Node.js, or external libraries.

## 4. Project Description

Student Record Explorer lets users add, search, and delete student records. Each record contains a student name, subject, and mark. The application displays the total number of students, the average mark, and the student with the highest mark.

Users can export records to a JSON file and import a previously exported JSON file. Imported data is checked for valid names, subjects, and marks.

## 5. Project Structure

```text
javascript-experiment-lab/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 6. Concepts and Implementation

### 6.1 Functions

Functions organize reusable actions. The project uses functions to calculate grades, display records, update statistics, validate imported data, and create student IDs.

The grade bands are:

| Mark        | Grade          |
| ----------- | -------------- |
| 90 or above | A+             |
| 80–89.99    | A              |
| 70–79.99    | B              |
| 60–69.99    | C              |
| 50–59.99    | D              |
| Below 50    | Needs practice |

### 6.2 Arrays

Student records are stored in an array. The application adds records to the array, filters it during a search, removes records when requested, and uses array methods to calculate statistics.

### 6.3 Strings

The search feature trims extra spaces and ignores capitalization. It checks whether the search text appears in a student’s name or subject.

### 6.4 Objects

Each student is represented by an object containing an ID, name, subject, and mark. For example:

```js
{
  id: "student-1",
  name: "Asha",
  subject: "Computer Science",
  mark: 92
}
```

### 6.5 File Handling

The export feature converts the records array into JSON and downloads it as `students.json`.

The import feature reads a JSON file selected by the user, parses its contents, and checks that each record has a name, subject, and numeric mark from 0 to 100. Invalid data produces an error message.

## 7. Procedure

1. Open `index.html` in a modern browser.
2. Observe the sample student records.
3. Add a student name, subject, and mark.
4. Search using a student name or subject.
5. Observe the record count, average mark, and highest mark.
6. Delete a record and check that the results update.
7. Export the records as a JSON file.
8. Import the saved JSON file.
9. Try importing an invalid file and observe the validation message.
10. Reset the sample data.

## 8. Run Locally

1. Download or extract the project files into one folder.
2. Open `index.html` in a modern browser.
3. Use the form and toolbar to try the application’s features.

No installation is required.

## 9. Publish Using GitHub Pages

1. Create a GitHub repository named `javascript-experiment-lab`.
2. Add all four project files to the repository’s top-level folder.
3. Open the repository’s **Settings**, then select **Pages**.
4. Under the build and deployment settings, choose **Deploy from a branch**.
5. Select the `main` branch and the `/(root)` folder.
6. Save and wait for GitHub Pages to deploy the site.

**Project URL:** `https://YOUR-USERNAME.github.io/javascript-experiment-lab/`

## 10. Expected Result

A working browser application that displays student records and supports adding, searching, deleting, and viewing summary statistics. It also supports exporting records to JSON and importing valid JSON records.
