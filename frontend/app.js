const REQUIRED_SELECTION_COUNT = 4;
const TRACE_DELAY_MS = 260;

const courses = [
  { course_id: "CSC160", name: "Introduction to Computer Science", category: "Computer Science", sections: [
    { section: "A", days: "MWF", time: "9:00-9:50", room: "Hagfors 150", instructor: "Dr. Ahmed" },
    { section: "B", days: "TTH", time: "11:00-12:15", room: "Hagfors 160", instructor: "Dr. Ahmed" },
  ] },
  { course_id: "CSC170", name: "Programming in Python", category: "Computer Science", sections: [
    { section: "A", days: "MWF", time: "10:00-10:50", room: "Hagfors 152", instructor: "Dr. Johnson" },
    { section: "B", days: "TTH", time: "1:00-2:15", room: "Hagfors 161", instructor: "Dr. Johnson" },
  ] },
  { course_id: "CSC210", name: "Data Structures", category: "Computer Science", sections: [
    { section: "A", days: "MWF", time: "9:00-9:50", room: "Hagfors 155", instructor: "Dr. Lee" },
    { section: "B", days: "TTH", time: "11:00-12:15", room: "Hagfors 155", instructor: "Dr. Lee" },
    { section: "C", days: "MWF", time: "1:00-1:50", room: "Hagfors 155", instructor: "Dr. Lee" },
  ] },
  { course_id: "CSC240", name: "Computer Organization", category: "Computer Science", sections: [
    { section: "A", days: "MWF", time: "10:00-10:50", room: "Hagfors 162", instructor: "Dr. Carter" },
    { section: "B", days: "TTH", time: "2:30-3:45", room: "Hagfors 162", instructor: "Dr. Carter" },
  ] },
  { course_id: "CSC330", name: "Software Engineering", category: "Computer Science", sections: [
    { section: "A", days: "MWF", time: "11:00-11:50", room: "Hagfors 170", instructor: "Dr. Nelson" },
    { section: "B", days: "TTH", time: "1:00-2:15", room: "Hagfors 170", instructor: "Dr. Nelson" },
  ] },
  { course_id: "CSC373", name: "Artificial Intelligence", category: "Computer Science", sections: [
    { section: "A", days: "MWF", time: "1:00-1:50", room: "Hagfors 250", instructor: "Dr. Warren" },
    { section: "B", days: "TTH", time: "11:00-12:15", room: "Hagfors 250", instructor: "Dr. Warren" },
  ] },
  { course_id: "CSC385", name: "Database Systems", category: "Computer Science", sections: [
    { section: "A", days: "MWF", time: "2:00-2:50", room: "Hagfors 255", instructor: "Dr. Smith" },
    { section: "B", days: "TTH", time: "9:30-10:45", room: "Hagfors 255", instructor: "Dr. Smith" },
  ] },
  { course_id: "CSC410", name: "Operating Systems", category: "Computer Science", sections: [
    { section: "A", days: "MWF", time: "12:00-12:50", room: "Hagfors 260", instructor: "Dr. Kim" },
    { section: "B", days: "TTH", time: "2:30-3:45", room: "Hagfors 260", instructor: "Dr. Kim" },
  ] },
  { course_id: "DSC200", name: "Introduction to Data Science", category: "Data Science", sections: [
    { section: "A", days: "MWF", time: "9:00-9:50", room: "Hagfors 270", instructor: "Dr. Patel" },
    { section: "B", days: "TTH", time: "1:00-2:15", room: "Hagfors 270", instructor: "Dr. Patel" },
  ] },
  { course_id: "DSC260", name: "Data Visualization", category: "Data Science", sections: [
    { section: "A", days: "MWF", time: "11:00-11:50", room: "Hagfors 272", instructor: "Dr. Garcia" },
    { section: "B", days: "TTH", time: "9:30-10:45", room: "Hagfors 272", instructor: "Dr. Garcia" },
  ] },
  { course_id: "DSC310", name: "Machine Learning Foundations", category: "Data Science", sections: [
    { section: "A", days: "MWF", time: "1:00-1:50", room: "Hagfors 274", instructor: "Dr. Chen" },
    { section: "B", days: "TTH", time: "11:00-12:15", room: "Hagfors 274", instructor: "Dr. Chen" },
  ] },
  { course_id: "DSC340", name: "Applied Statistics with Python", category: "Data Science", sections: [
    { section: "A", days: "MWF", time: "10:00-10:50", room: "Hagfors 276", instructor: "Dr. Brown" },
    { section: "B", days: "TTH", time: "2:30-3:45", room: "Hagfors 276", instructor: "Dr. Brown" },
  ] },
  { course_id: "DSC380", name: "Data Mining", category: "Data Science", sections: [
    { section: "A", days: "MWF", time: "2:00-2:50", room: "Hagfors 278", instructor: "Dr. Wilson" },
    { section: "B", days: "TTH", time: "1:00-2:15", room: "Hagfors 278", instructor: "Dr. Wilson" },
  ] },
  { course_id: "DSC420", name: "Big Data Analytics", category: "Data Science", sections: [
    { section: "A", days: "MWF", time: "12:00-12:50", room: "Hagfors 280", instructor: "Dr. Morgan" },
    { section: "B", days: "TTH", time: "9:30-10:45", room: "Hagfors 280", instructor: "Dr. Morgan" },
  ] },
  { course_id: "MAT145", name: "Precalculus", category: "Math", sections: [
    { section: "A", days: "MWF", time: "9:00-9:50", room: "Old Main 201", instructor: "Dr. Davis" },
    { section: "B", days: "TTH", time: "11:00-12:15", room: "Old Main 202", instructor: "Dr. Davis" },
  ] },
  { course_id: "MAT146", name: "Calculus I", category: "Math", sections: [
    { section: "A", days: "MWF", time: "10:00-10:50", room: "Old Main 203", instructor: "Dr. Thompson" },
    { section: "B", days: "TTH", time: "1:00-2:15", room: "Old Main 204", instructor: "Dr. Thompson" },
  ] },
  { course_id: "MAT163", name: "Discrete Mathematics", category: "Math", sections: [
    { section: "A", days: "MWF", time: "11:00-11:50", room: "Old Main 205", instructor: "Dr. Anderson" },
    { section: "B", days: "TTH", time: "9:30-10:45", room: "Old Main 206", instructor: "Dr. Anderson" },
  ] },
  { course_id: "MAT271", name: "Linear Algebra", category: "Math", sections: [
    { section: "A", days: "MWF", time: "1:00-1:50", room: "Old Main 207", instructor: "Dr. Martin" },
    { section: "B", days: "TTH", time: "2:30-3:45", room: "Old Main 208", instructor: "Dr. Martin" },
  ] },
  { course_id: "MAT301", name: "Probability and Statistics", category: "Math", sections: [
    { section: "A", days: "MWF", time: "2:00-2:50", room: "Old Main 209", instructor: "Dr. Clark" },
    { section: "B", days: "TTH", time: "11:00-12:15", room: "Old Main 210", instructor: "Dr. Clark" },
  ] },
  { course_id: "MAT314", name: "Numerical Methods", category: "Math", sections: [
    { section: "A", days: "MWF", time: "12:00-12:50", room: "Old Main 211", instructor: "Dr. Lewis" },
    { section: "B", days: "TTH", time: "1:00-2:15", room: "Old Main 212", instructor: "Dr. Lewis" },
  ] },
  { course_id: "ENG111", name: "College Writing", category: "Gen Ed", sections: [
    { section: "A", days: "MWF", time: "9:00-9:50", room: "Lindell 101", instructor: "Prof. Green" },
    { section: "B", days: "TTH", time: "2:30-3:45", room: "Lindell 102", instructor: "Prof. Green" },
  ] },
  { course_id: "COM120", name: "Public Speaking", category: "Gen Ed", sections: [
    { section: "A", days: "MWF", time: "10:00-10:50", room: "Lindell 103", instructor: "Prof. Hill" },
    { section: "B", days: "TTH", time: "11:00-12:15", room: "Lindell 104", instructor: "Prof. Hill" },
  ] },
  { course_id: "HIS150", name: "World History", category: "Gen Ed", sections: [
    { section: "A", days: "MWF", time: "11:00-11:50", room: "Lindell 105", instructor: "Prof. Adams" },
    { section: "B", days: "TTH", time: "9:30-10:45", room: "Lindell 106", instructor: "Prof. Adams" },
  ] },
  { course_id: "PHI130", name: "Introduction to Philosophy", category: "Gen Ed", sections: [
    { section: "A", days: "MWF", time: "1:00-1:50", room: "Lindell 107", instructor: "Prof. Baker" },
    { section: "B", days: "TTH", time: "1:00-2:15", room: "Lindell 108", instructor: "Prof. Baker" },
  ] },
  { course_id: "REL200", name: "Religion and Society", category: "Gen Ed", sections: [
    { section: "A", days: "MWF", time: "2:00-2:50", room: "Old Main 301", instructor: "Prof. Young" },
    { section: "B", days: "TTH", time: "11:00-12:15", room: "Old Main 302", instructor: "Prof. Young" },
  ] },
  { course_id: "ART105", name: "Introduction to Studio Art", category: "Gen Ed", sections: [
    { section: "A", days: "MWF", time: "12:00-12:50", room: "Art Building 101", instructor: "Prof. Rivera" },
    { section: "B", days: "TTH", time: "2:30-3:45", room: "Art Building 102", instructor: "Prof. Rivera" },
  ] },
  { course_id: "BIO101", name: "Biology and Society", category: "Gen Ed", sections: [
    { section: "A", days: "MWF", time: "10:00-10:50", room: "Science 101", instructor: "Prof. Walker" },
    { section: "B", days: "TTH", time: "9:30-10:45", room: "Science 102", instructor: "Prof. Walker" },
  ] },
  { course_id: "SOC121", name: "Introduction to Sociology", category: "Gen Ed", sections: [
    { section: "A", days: "MWF", time: "11:00-11:50", room: "Old Main 310", instructor: "Prof. King" },
    { section: "B", days: "TTH", time: "1:00-2:15", room: "Old Main 311", instructor: "Prof. King" },
  ] },
];

const selectedCourseIds = new Set();
let isSolving = false;

const courseList = document.querySelector("#course-list");
const selectedCount = document.querySelector("#selected-count");
const runButton = document.querySelector("#run-button");
const resetButton = document.querySelector("#reset-button");
const validDemoButton = document.querySelector("#valid-demo-button");
const invalidDemoButton = document.querySelector("#invalid-demo-button");
const traceWindow = document.querySelector("#trace-window");
const resultPanel = document.querySelector("#result-panel");
const solverStatus = document.querySelector("#solver-status");

function renderCourses() {
  courseList.innerHTML = "";

  courses.forEach((course, index) => {
    const card = document.createElement("article");
    card.className = "course-card";
    card.dataset.courseId = course.course_id;

    if (selectedCourseIds.has(course.course_id)) {
      card.classList.add("selected");
    }

    card.innerHTML = `
      <div class="course-topline">
        <div>
          <span class="course-id">${course.course_id}</span>
          <span class="course-name">${course.name}</span>
        </div>
        <span class="course-number">${index + 1}</span>
      </div>
      <span class="category">${course.category}</span>
      <div class="section-list">
        ${course.sections.map((section) => `
          <div class="section-chip">
            <strong>${section.section}</strong>
            <span>${section.days} ${section.time}</span>
          </div>
        `).join("")}
      </div>
    `;

    card.addEventListener("click", () => toggleCourse(course.course_id));
    courseList.appendChild(card);
  });
}

function toggleCourse(courseId) {
  if (isSolving) {
    return;
  }

  if (selectedCourseIds.has(courseId)) {
    selectedCourseIds.delete(courseId);
  } else if (selectedCourseIds.size < REQUIRED_SELECTION_COUNT) {
    selectedCourseIds.add(courseId);
  }

  updateSelectionUi();
}

function updateSelectionUi() {
  selectedCount.textContent = `${selectedCourseIds.size} / ${REQUIRED_SELECTION_COUNT}`;
  runButton.disabled = selectedCourseIds.size !== REQUIRED_SELECTION_COUNT || isSolving;
  solverStatus.textContent = selectedCourseIds.size === REQUIRED_SELECTION_COUNT
    ? "Ready to solve."
    : "Waiting for four courses.";
  renderCourses();
}

function applyDemoSelection(courseNumbers) {
  if (isSolving) {
    return;
  }

  selectedCourseIds.clear();
  courseNumbers.forEach((number) => {
    selectedCourseIds.add(courses[number - 1].course_id);
  });
  clearTrace();
  showEmptyResult("Demo loaded. Run the solver when ready.");
  updateSelectionUi();
}

function clearTrace() {
  traceWindow.innerHTML = '<div class="trace-line muted">Solver trace will appear here.</div>';
}

async function addTraceLine(message, type = "info", depth = 0) {
  if (traceWindow.querySelector(".muted")) {
    traceWindow.innerHTML = "";
  }

  const line = document.createElement("div");
  line.className = `trace-line ${type}`;
  line.textContent = `${"  ".repeat(depth)}${message}`;
  traceWindow.appendChild(line);
  traceWindow.scrollTop = traceWindow.scrollHeight;
  await sleep(TRACE_DELAY_MS);
}

function sleep(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

function getSelectedCourses() {
  return courses.filter((course) => selectedCourseIds.has(course.course_id));
}

function sectionLabel(section) {
  return `Section ${section.section} (${section.days} ${section.time})`;
}

function parseDays(days) {
  const parsedDays = new Set();
  let index = 0;

  while (index < days.length) {
    if (days.slice(index, index + 2) === "TH") {
      parsedDays.add("TH");
      index += 2;
    } else {
      parsedDays.add(days[index]);
      index += 1;
    }
  }

  return parsedDays;
}

function parseTimeValue(timeValue) {
  const [hourText, minuteText] = timeValue.split(":");
  let hour = Number(hourText);
  const minute = Number(minuteText);

  if (hour >= 1 && hour <= 7) {
    hour += 12;
  }

  return hour * 60 + minute;
}

function parseTimeInterval(timeInterval) {
  const [startText, endText] = timeInterval.split("-");
  return [parseTimeValue(startText), parseTimeValue(endText)];
}

function sectionsConflict(firstSection, secondSection) {
  const firstDays = parseDays(firstSection.days);
  const secondDays = parseDays(secondSection.days);
  const daysOverlap = [...firstDays].some((day) => secondDays.has(day));

  const [firstStart, firstEnd] = parseTimeInterval(firstSection.time);
  const [secondStart, secondEnd] = parseTimeInterval(secondSection.time);
  const timesOverlap = firstStart < secondEnd && secondStart < firstEnd;

  return daysOverlap && timesOverlap;
}

function sectionsAreCompatible(firstSection, secondSection) {
  return !sectionsConflict(firstSection, secondSection);
}

function buildInitialDomains(selectedCourses) {
  const domains = {};

  selectedCourses.forEach((course) => {
    domains[course.course_id] = [...course.sections];
  });

  return domains;
}

function cloneDomains(domains) {
  const clone = {};

  Object.entries(domains).forEach(([courseId, domain]) => {
    clone[courseId] = [...domain];
  });

  return clone;
}

async function printInitialCspState(selectedCourses, domains) {
  await addTraceLine("Running CSP Solver...", "success");
  await addTraceLine("Variables selected by the user:", "info");

  for (const course of selectedCourses) {
    await addTraceLine(`${course.course_id} - ${course.name}`, "info", 1);
  }

  await addTraceLine("Initial domains:", "info");

  for (const course of selectedCourses) {
    const domainText = domains[course.course_id].map(sectionLabel).join(", ");
    await addTraceLine(`${course.course_id}: ${domainText}`, "muted", 1);
  }
}

async function selectUnassignedCourse(selectedCourses, assignment, domains) {
  const unassignedCourses = selectedCourses.filter((course) => !assignment[course.course_id]);

  const chosenCourse = unassignedCourses.reduce((bestCourse, course) => {
    if (!bestCourse) {
      return course;
    }

    return domains[course.course_id].length < domains[bestCourse.course_id].length
      ? course
      : bestCourse;
  }, null);

  await addTraceLine(
    `MRV chose ${chosenCourse.course_id} because it has ${domains[chosenCourse.course_id].length} remaining section option(s).`,
    "success"
  );

  return chosenCourse;
}

function orderSectionsByLeastConstrainingValue(course, selectedCourses, assignment, domains) {
  const otherUnassignedCourses = selectedCourses.filter((otherCourse) => {
    return otherCourse.course_id !== course.course_id && !assignment[otherCourse.course_id];
  });

  function countRemovedOptions(candidateSection) {
    let removedCount = 0;

    otherUnassignedCourses.forEach((otherCourse) => {
      domains[otherCourse.course_id].forEach((otherSection) => {
        if (!sectionsAreCompatible(candidateSection, otherSection)) {
          removedCount += 1;
        }
      });
    });

    return removedCount;
  }

  return [...domains[course.course_id]].sort((firstSection, secondSection) => {
    return countRemovedOptions(firstSection) - countRemovedOptions(secondSection);
  });
}

function isSectionConsistentWithAssignment(assignment, candidateSection) {
  return Object.values(assignment).every((assignedValue) => {
    return sectionsAreCompatible(assignedValue.section, candidateSection);
  });
}

async function forwardCheck(selectedCourses, assignment, domains, chosenCourseId, chosenSection, depth) {
  const reducedDomains = cloneDomains(domains);
  reducedDomains[chosenCourseId] = [chosenSection];

  await addTraceLine(
    `Forward checking after choosing ${chosenCourseId} ${sectionLabel(chosenSection)}...`,
    "info",
    depth
  );

  for (const course of selectedCourses) {
    const courseId = course.course_id;

    if (assignment[courseId]) {
      continue;
    }

    const originalDomain = reducedDomains[courseId];
    const filteredDomain = originalDomain.filter((section) => {
      return sectionsAreCompatible(chosenSection, section);
    });
    const removedSections = originalDomain.filter((section) => {
      return !filteredDomain.includes(section);
    });

    reducedDomains[courseId] = filteredDomain;

    if (removedSections.length > 0) {
      const removedText = removedSections.map(sectionLabel).join(", ");
      await addTraceLine(`Removed from ${courseId}: ${removedText}`, "warn", depth + 1);
    }

    if (filteredDomain.length === 0) {
      await addTraceLine(`${courseId} has no sections left. Backtracking is needed.`, "error", depth + 1);
      return null;
    }
  }

  return reducedDomains;
}

async function backtrack(selectedCourses, assignment, domains, depth = 0) {
  if (Object.keys(assignment).length === selectedCourses.length) {
    await addTraceLine("All four courses have been assigned successfully.", "success");
    return { ...assignment };
  }

  const course = await selectUnassignedCourse(selectedCourses, assignment, domains);
  const orderedSections = orderSectionsByLeastConstrainingValue(course, selectedCourses, assignment, domains);
  const orderedText = orderedSections.map(sectionLabel).join(", ");

  await addTraceLine(`Trying ${course.course_id} sections in this order: ${orderedText}`, "info", depth);

  for (const section of orderedSections) {
    await addTraceLine(`Trying ${course.course_id} ${sectionLabel(section)}...`, "info", depth);

    if (!isSectionConsistentWithAssignment(assignment, section)) {
      await addTraceLine("Conflict with the current partial schedule. Skipping.", "warn", depth);
      continue;
    }

    assignment[course.course_id] = { course, section };
    await addTraceLine(`Assigned ${course.course_id} ${sectionLabel(section)}.`, "success", depth);

    const reducedDomains = await forwardCheck(
      selectedCourses,
      assignment,
      domains,
      course.course_id,
      section,
      depth
    );

    if (reducedDomains) {
      const result = await backtrack(selectedCourses, assignment, reducedDomains, depth + 1);

      if (result) {
        return result;
      }
    }

    await addTraceLine(`Undoing ${course.course_id} ${sectionLabel(section)}.`, "warn", depth);
    delete assignment[course.course_id];
  }

  await addTraceLine(`No valid section worked for ${course.course_id}.`, "error", depth);
  return null;
}

async function solveSchedule(selectedCourses) {
  const domains = buildInitialDomains(selectedCourses);

  await printInitialCspState(selectedCourses, domains);
  return backtrack(selectedCourses, {}, domains);
}

async function runSolver() {
  if (selectedCourseIds.size !== REQUIRED_SELECTION_COUNT || isSolving) {
    return;
  }

  isSolving = true;
  runButton.disabled = true;
  solverStatus.textContent = "Solving...";
  resultPanel.className = "result-panel empty";
  resultPanel.innerHTML = "<h2>Schedule Result</h2><p>Solver is running.</p>";
  traceWindow.innerHTML = "";

  const solution = await solveSchedule(getSelectedCourses());

  if (solution) {
    solverStatus.textContent = "Valid schedule found.";
    renderSolution(solution);
  } else {
    solverStatus.textContent = "No valid schedule found.";
    renderNoSolution();
  }

  isSolving = false;
  updateSelectionUi();
}

function renderSolution(solution) {
  const assignedValues = Object.values(solution);

  resultPanel.className = "result-panel";
  resultPanel.innerHTML = `
    <div class="result-banner success">Valid Schedule Found</div>
    <div class="schedule-list">
      ${assignedValues.map(({ course, section }) => `
        <article class="schedule-card">
          <strong>${course.course_id} - ${course.name}</strong>
          <span>Section ${section.section}</span>
          <span>${section.days} ${section.time}</span>
          <span>${section.room}</span>
        </article>
      `).join("")}
    </div>
    ${renderWeeklyGrid(assignedValues)}
  `;
}

function renderNoSolution() {
  resultPanel.className = "result-panel";
  resultPanel.innerHTML = `
    <div class="result-banner error">No valid schedule found</div>
    <p>The selected courses contain too many conflicts.</p>
  `;
}

function showEmptyResult(message) {
  resultPanel.className = "result-panel empty";
  resultPanel.innerHTML = `<h2>Schedule Result</h2><p>${message}</p>`;
}

function renderWeeklyGrid(assignedValues) {
  const days = [
    ["M", "Monday"],
    ["T", "Tuesday"],
    ["W", "Wednesday"],
    ["TH", "Thursday"],
    ["F", "Friday"],
  ];

  return `
    <div class="schedule-grid">
      ${days.map(([dayCode, dayName]) => {
        const dayItems = assignedValues
          .filter(({ section }) => parseDays(section.days).has(dayCode))
          .sort((first, second) => parseTimeInterval(first.section.time)[0] - parseTimeInterval(second.section.time)[0]);

        return `
          <div class="day-column">
            <div class="day-title">${dayName}</div>
            ${dayItems.map(({ course, section }) => `
              <div class="day-item">
                <strong>${course.course_id}</strong>
                <span>${section.time}</span>
              </div>
            `).join("") || '<div class="day-item"><span>No class</span></div>'}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function resetApp() {
  if (isSolving) {
    return;
  }

  selectedCourseIds.clear();
  clearTrace();
  showEmptyResult("Run the solver to generate a schedule.");
  updateSelectionUi();
}

runButton.addEventListener("click", runSolver);
resetButton.addEventListener("click", resetApp);
validDemoButton.addEventListener("click", () => applyDemoSelection([3, 6, 10, 15]));
invalidDemoButton.addEventListener("click", () => applyDemoSelection([1, 3, 6, 11]));

renderCourses();
showEmptyResult("Run the solver to generate a schedule.");
updateSelectionUi();
