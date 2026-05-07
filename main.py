from data.courses import COURSES
from solver.csp_solver import solve_schedule
from utils.display import (
    display_available_courses,
    display_no_solution,
    display_schedule,
    display_welcome,
)


REQUIRED_COURSE_COUNT = 4


def get_course_selection(courses):
    """Ask the user to select exactly four unique courses by menu number."""
    while True:
        raw_selection = input(
            f"\nSelect {REQUIRED_COURSE_COUNT} courses by number "
            "(example: 1 3 5 7): "
        ).strip()

        try:
            selected_numbers = [int(value) for value in raw_selection.replace(",", " ").split()]
        except ValueError:
            print("Please enter course numbers only.")
            continue

        if len(selected_numbers) != REQUIRED_COURSE_COUNT:
            print(f"Please select exactly {REQUIRED_COURSE_COUNT} courses.")
            continue

        if len(set(selected_numbers)) != REQUIRED_COURSE_COUNT:
            print("Please choose four different courses.")
            continue

        if any(number < 1 or number > len(courses) for number in selected_numbers):
            print("One or more course numbers are outside the available range.")
            continue

        return [courses[number - 1] for number in selected_numbers]


def main():
    display_welcome()
    display_available_courses(COURSES)

    selected_courses = get_course_selection(COURSES)
    solution = solve_schedule(selected_courses)

    if solution:
        display_schedule(solution)
    else:
        display_no_solution()


if __name__ == "__main__":
    main()
