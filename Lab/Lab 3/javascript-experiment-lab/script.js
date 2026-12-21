"use strict";

const SAMPLE_STUDENTS = [
  {
    id: "student-1",
    name: "Asha",
    subject: "Computer Science",
    mark: 92
  },
  {
    id: "student-2",
    name: "Ravi",
    subject: "Mathematics",
    mark: 84
  }
];

let students = SAMPLE_STUDENTS.map((student) => ({ ...student }));

const studentForm = document.querySelector("#student-form");
const nameInput = document.querySelector("#student-name");
const subjectInput = document.querySelector("#student-subject");
const markInput = document.querySelector("#student-mark");
const searchInput = document.querySelector("#search-input");
const tableBody = document.querySelector("#students-table-body");
const totalCount = document.querySelector("#total-count");
const averageMark = document.querySelector("#average-mark");
const highestMark = document.querySelector("#highest-mark");
const recordSummary = document.querySelector("#record-summary");
const statusMessage = document.querySelector("#status-message");
const importFileInput = document.querySelector("#import-file");
const exportButton = document.querySelector("#export-button");
const resetButton = document.querySelector("#reset-button");

function createId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `student-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getGrade(mark) {
  if (mark >= 90) return "A+";
  if (mark >= 80) return "A";
  if (mark >= 70) return "B";
  if (mark >= 60) return "C";
  if (mark >= 50) return "D";
  return "Needs practice";
}

function formatMark(mark) {
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2
  }).format(mark);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return replacements[character];
  });
}

function showMessage(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
}

function getVisibleStudents() {
  const query = searchInput.value.trim().toLocaleLowerCase();

  if (!query) {
    return students;
  }

  return students.filter((student) => {
    return (
      student.name.toLocaleLowerCase().includes(query) ||
      student.subject.toLocaleLowerCase().includes(query)
    );
  });
}

function renderStatistics() {
  totalCount.textContent = String(students.length);

  if (students.length === 0) {
    averageMark.textContent = "—";
    highestMark.textContent = "—";
    return;
  }

  const totalMarks = students.reduce((sum, student) => sum + student.mark, 0);
  const average = totalMarks / students.length;

  const highestStudent = students.reduce((highest, student) => {
    return student.mark > highest.mark ? student : highest;
  });

  averageMark.textContent = formatMark(average);
  highestMark.textContent =
    `${highestStudent.name} (${formatMark(highestStudent.mark)})`;
}

function renderTable() {
  const visibleStudents = getVisibleStudents();

  recordSummary.textContent =
    `Showing ${visibleStudents.length} of ${students.length} records`;

  if (visibleStudents.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td class="empty-cell" colspan="5">
          No matching student records.
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = visibleStudents
    .map((student) => {
      const safeId = escapeHTML(student.id);
      const safeName = escapeHTML(student.name);
      const safeSubject = escapeHTML(student.subject);

      return `
        <tr>
          <td>${safeName}</td>
          <td>${safeSubject}</td>
          <td>${formatMark(student.mark)}</td>
          <td><span class="grade-pill">${getGrade(student.mark)}</span></td>
          <td>
            <button
              class="delete-button"
              type="button"
              data-delete-id="${safeId}"
              aria-label="Delete record for ${safeName}"
            >
              Delete
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function render() {
  renderStatistics();
  renderTable();
}

studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!studentForm.reportValidity()) {
    return;
  }

  const name = nameInput.value.trim();
  const subject = subjectInput.value.trim();
  const mark = Number(markInput.value);

  if (!name || !subject) {
    showMessage("Enter a name and subject.", true);
    return;
  }

  if (!Number.isFinite(mark) || mark < 0 || mark > 100) {
    showMessage("Enter a mark from 0 to 100.", true);
    return;
  }

  students.push({
    id: createId(),
    name,
    subject,
    mark
  });

  studentForm.reset();
  searchInput.value = "";
  render();
  showMessage(`${name} was added.`);
  nameInput.focus();
});

searchInput.addEventListener("input", () => {
  renderTable();
});

tableBody.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof Element)) {
    return;
  }

  const deleteButton = target.closest("[data-delete-id]");

  if (!deleteButton) {
    return;
  }

  const studentId = deleteButton.getAttribute("data-delete-id");
  const studentToDelete = students.find((student) => student.id === studentId);

  if (!studentToDelete) {
    return;
  }

  students = students.filter((student) => student.id !== studentId);
  render();
  showMessage(`${studentToDelete.name}'s record was deleted.`);
});

exportButton.addEventListener("click", () => {
  const jsonText = JSON.stringify(students, null, 2);
  const blob = new Blob([jsonText], { type: "application/json" });
  const downloadUrl = URL.createObjectURL(blob);
  const downloadLink = document.createElement("a");

  downloadLink.href = downloadUrl;
  downloadLink.download = "students.json";
  document.body.appendChild(downloadLink);
  downloadLink.click();
  downloadLink.remove();

  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  showMessage("Your records were exported as students.json.");
});

importFileInput.addEventListener("change", async () => {
  const file = importFileInput.files?.[0];

  if (!file) {
    return;
  }

  try {
    const fileText = await file.text();
    const parsedData = JSON.parse(fileText);

    if (!Array.isArray(parsedData)) {
      throw new Error("The JSON file must contain an array of student records.");
    }

    const importedStudents = parsedData.map((record, index) => {
      const validObject =
        record !== null &&
        typeof record === "object" &&
        !Array.isArray(record);

      if (!validObject) {
        throw new Error(`Record ${index + 1} is not a valid object.`);
      }

      const nameIsValid =
        typeof record.name === "string" && record.name.trim().length > 0;
      const subjectIsValid =
        typeof record.subject === "string" && record.subject.trim().length > 0;
      const markIsValid =
        typeof record.mark === "number" &&
        Number.isFinite(record.mark) &&
        record.mark >= 0 &&
        record.mark <= 100;

      if (!nameIsValid || !subjectIsValid || !markIsValid) {
        throw new Error(
          `Record ${index + 1} needs a name, subject, and mark from 0 to 100.`
        );
      }

      return {
        id: createId(),
        name: record.name.trim(),
        subject: record.subject.trim(),
        mark: record.mark
      };
    });

    students = importedStudents;
    searchInput.value = "";
    render();
    showMessage(`Imported ${students.length} student record(s).`);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "The file could not be imported.";

    showMessage(`Import failed: ${message}`, true);
  } finally {
    importFileInput.value = "";
  }
});

resetButton.addEventListener("click", () => {
  students = SAMPLE_STUDENTS.map((student) => ({ ...student }));
  searchInput.value = "";
  render();
  showMessage("The sample records were restored.");
});

render();