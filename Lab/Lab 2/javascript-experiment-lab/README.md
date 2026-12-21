# Student Record Explorer

A browser-based student record manager built with HTML, CSS, and JavaScript.

## Features

- Add student names, subjects, and marks
- Search records by name or subject
- Calculate the total record count and average mark
- Display the student with the highest mark
- Assign a grade based on the mark
- Delete individual student records
- Import and export records as JSON
- Restore the sample student records

## Run locally

1. Download or copy the project files into one folder.
2. Open `index.html` in a modern web browser.
3. Use the form to add a student, or try the included sample records.

No server, database, Node.js, or external library is required.

## JSON format

Imported files should contain an array of records like this:

```json
[
  {
    "name": "Asha",
    "subject": "Computer Science",
    "mark": 92
  },
  {
    "name": "Ravi",
    "subject": "Mathematics",
    "mark": 84
  }
]
