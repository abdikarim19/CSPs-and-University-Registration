def display_welcome():
    print("=" * 52)
    print("Welcome to the CSP Course Registration Simulator")
    print("=" * 52)


def display_available_courses(courses):
    print("\nAvailable Courses:")
    for index, course in enumerate(courses, start=1):
        print(f"{index:>2}. {course['course_id']} - {course['name']} ({course['category']})")
        for section in course["sections"]:
            print(f"    Section {section['section']}: {section['days']} {section['time']}")


def display_schedule(solution):
    print("\nValid Schedule Found!")
    print("-" * 52)

    for course_id, assigned_value in solution.items():
        course = assigned_value["course"]
        section = assigned_value["section"]

        print(f"\n{course_id} - {course['name']}")
        print(f"Section {section['section']}")
        print(f"{section['days']} {section['time']}")
        print(section["room"])
        print(f"Instructor: {section['instructor']}")


def display_no_solution():
    print("\nNo valid schedule found.")
    print("The selected courses contain too many conflicts.")
