# CSP Course Registration Simulator

A Python-only terminal application that demonstrates how Constraint Satisfaction Problems (CSPs) can solve a simplified university course registration problem. The simulator displays a mock semester course pool, asks the user to choose exactly four courses, and uses an upgraded CSP solver to find a conflict-free schedule.



## Project Overview

University registration is a natural scheduling problem: students want courses, each course has possible sections, and a valid semester schedule must avoid time conflicts. This project models that process as a CSP and solves it from scratch without external CSP libraries.

The application:

- Displays available mock courses with section days and times
- Lets the user select exactly four courses
- Treats each selected course as a CSP variable
- Treats each selected course's sections as its domain
- Uses MRV, forward checking, and recursive backtracking
- Prints a step-by-step solver trace in the terminal
- Prints either a valid schedule or a no-solution message

The original terminal version of this project is treated as `csp-v2`. The optional static frontend in `frontend/` mirrors the same CSP idea visually without changing the Python terminal app.

## CSP Mapping

In this project, the registration problem maps to a CSP like this:

| CSP Concept | Course Registration Meaning |
| --- | --- |
| Variables | The four courses selected by the user |
| Domains | The available sections for each selected course |
| Values | One chosen section for a course |
| Constraints | Selected sections must not overlap in days and time |

Room and instructor are included in the data model, but they are not enforced as constraints yet.

## Constraints

The solver currently enforces only schedule conflicts.

A conflict occurs when two sections:

1. Meet on at least one of the same days
2. Have overlapping time intervals

For example, a Monday/Wednesday/Friday section from `9:00-9:50` conflicts with another Monday/Wednesday/Friday section from `9:30-10:20`, but it does not conflict with a Tuesday/Thursday section at the same time.

## Solver Techniques

### Recursive Backtracking

The solver builds the schedule one course at a time. If a section choice leads to a dead end, the solver undoes that choice and tries another section.

### MRV Heuristic

MRV stands for Minimum Remaining Values. Instead of assigning courses in the order the user typed them, the solver chooses the unassigned course with the fewest remaining valid sections. This helps the solver discover impossible paths earlier.

### Forward Checking

After the solver assigns a section, it immediately removes conflicting sections from the remaining unassigned courses. If any course loses all of its possible sections, the solver backtracks right away.

### Solver Trace

The terminal output shows the solving process step by step:

- Which variables were selected
- What each course's starting domain is
- Which course MRV chooses next
- Which sections are removed by forward checking
- When the solver backtracks
- When a complete schedule is found

This makes the CSP process visible instead of hiding the search inside the code.

## Project Structure

```text
csp-course-scheduler/
|
|-- main.py
|-- README.md
|-- requirements.txt
|
|-- data/
|   |-- __init__.py
|   `-- courses.py
|
|-- solver/
|   |-- __init__.py
|   |-- csp_solver.py
|   `-- constraints.py
|
`-- utils/
    |-- __init__.py
    `-- display.py
```

## How to Run

This project uses only the Python standard library.

```bash
python main.py
```

Then follow the terminal prompt and enter four course numbers, separated by spaces or commas.

Example:

```text
Select 4 courses by number (example: 1 3 5 7): 3 6 10 15
```

## Optional Frontend

A small static HTML/CSS/JavaScript frontend is included in `frontend/`.

Open this file in a browser:

```text
frontend/index.html
```

The frontend lets the user click four courses, run the solver, and watch the CSP trace appear step by step. It does not use Flask, a backend server, or external libraries.

## Example Output

```text
Running CSP Solver...

Variables selected by the user:
- CSC210 - Data Structures
- CSC373 - Artificial Intelligence
- DSC260 - Data Visualization
- MAT145 - Precalculus

MRV chose CSC373 because it has 2 remaining section option(s).
Trying CSC373 Section A (MWF 1:00-1:50)...
Assigned CSC373 Section A (MWF 1:00-1:50).
Forward checking after choosing CSC373 Section A (MWF 1:00-1:50)...
  Removed from CSC210: Section C (MWF 1:00-1:50)

Valid Schedule Found!
```

If no valid schedule exists:

```text
No valid schedule found.
The selected courses contain too many conflicts.
```

## Future Improvements

Possible future additions include:

- AC-3 / arc consistency to prune domains before search
- Room constraints to prevent two classes from using the same room at the same time
- Instructor constraints to prevent one instructor from teaching overlapping classes
- Student preferences for preferred days, times, or instructors
- More detailed schedule formatting by weekday
- A quiet mode that hides the trace for normal use
