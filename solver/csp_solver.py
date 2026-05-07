from copy import deepcopy

from solver.constraints import sections_conflict


def section_label(section):
    """Create a short human-readable label for solver trace messages."""
    return f"Section {section['section']} ({section['days']} {section['time']})"


def sections_are_compatible(first_section, second_section):
    """
    Return True when two sections can both appear in the same student schedule.

    This function is intentionally written as the positive version of the
    constraint. The lower-level helper says whether two sections conflict.
    The CSP solver usually wants to ask the friendlier question:
    "Can these two values live together?"
    """
    return not sections_conflict(first_section, second_section)


def build_initial_domains(selected_courses):
    """
    Build the CSP domains for the courses the user selected.

    In CSP language:
    - each selected course is a variable
    - each course's possible sections are that variable's domain

    The domain dictionary uses course_id as the key because course IDs are
    stable and easy to read in the trace output.
    """
    domains = {}

    for course in selected_courses:
        domains[course["course_id"]] = list(course["sections"])

    return domains


def print_initial_csp_state(selected_courses, domains):
    """Show the user how the registration problem is being modeled as a CSP."""
    print("\nRunning CSP Solver...")
    print("-" * 52)

    print("\nVariables selected by the user:")
    for course in selected_courses:
        print(f"- {course['course_id']} - {course['name']}")

    print("\nInitial domains:")
    for course in selected_courses:
        course_id = course["course_id"]
        section_names = ", ".join(
            section_label(section) for section in domains[course_id]
        )
        print(f"- {course_id}: {section_names}")


def select_unassigned_course(selected_courses, assignment, domains, trace=False):
    """
    Choose the next course using MRV: Minimum Remaining Values.

    Basic backtracking would simply assign courses in the order the user typed
    them. MRV is smarter. It looks at the remaining unassigned courses and asks:
    "Which course has the fewest section choices left?"

    The reason this helps is that tight courses are more likely to fail. Trying
    them earlier usually discovers impossible schedules sooner.
    """
    unassigned_courses = [
        course
        for course in selected_courses
        if course["course_id"] not in assignment
    ]

    chosen_course = min(
        unassigned_courses,
        key=lambda course: len(domains[course["course_id"]]),
    )

    if trace:
        course_id = chosen_course["course_id"]
        remaining_count = len(domains[course_id])
        print(
            f"\nMRV chose {course_id} because it has "
            f"{remaining_count} remaining section option(s)."
        )

    return chosen_course


def order_sections_by_least_constraining_value(course, selected_courses, assignment, domains):
    """
    Try sections in a helpful order using Least Constraining Value.

    This is a small extra heuristic that pairs nicely with MRV and forward
    checking. For each possible section, we count how many options it would
    remove from the other unassigned courses. The solver tries the section that
    removes the fewest future options first.

    The project requirement only asked for MRV and forward checking, but this
    helper makes the trace feel more intelligent while keeping the code readable.
    """
    course_id = course["course_id"]
    unassigned_other_courses = [
        other_course
        for other_course in selected_courses
        if other_course["course_id"] != course_id
        and other_course["course_id"] not in assignment
    ]

    def count_removed_options(candidate_section):
        removed_count = 0

        for other_course in unassigned_other_courses:
            other_course_id = other_course["course_id"]
            for other_section in domains[other_course_id]:
                if not sections_are_compatible(candidate_section, other_section):
                    removed_count += 1

        return removed_count

    return sorted(domains[course_id], key=count_removed_options)


def is_section_consistent_with_assignment(assignment, candidate_section):
    """
    Check whether a candidate section conflicts with the current partial schedule.

    This is the normal backtracking consistency check. The solver has already
    assigned some courses. Before adding a new section, it compares that section
    against every section already in the schedule.
    """
    for assigned_value in assignment.values():
        assigned_section = assigned_value["section"]

        if not sections_are_compatible(assigned_section, candidate_section):
            return False

    return True


def forward_check(selected_courses, assignment, domains, chosen_course_id, chosen_section, trace=False):
    """
    Prune future domains after making an assignment.

    Forward checking is the "look ahead" part of this solver. Once the solver
    chooses a section, any conflicting sections for the remaining courses become
    impossible. Instead of waiting to discover those conflicts later, we remove
    them right now from a copied domain dictionary.

    If any unassigned course loses all of its options, this path cannot lead to
    a complete schedule, so the solver immediately backtracks.
    """
    reduced_domains = deepcopy(domains)
    reduced_domains[chosen_course_id] = [chosen_section]

    if trace:
        print(f"Forward checking after choosing {chosen_course_id} {section_label(chosen_section)}...")

    for course in selected_courses:
        course_id = course["course_id"]

        # Assigned courses are already fixed, so there is no future domain to prune.
        if course_id in assignment:
            continue

        original_domain = reduced_domains[course_id]
        filtered_domain = [
            section
            for section in original_domain
            if sections_are_compatible(chosen_section, section)
        ]

        removed_sections = [
            section
            for section in original_domain
            if section not in filtered_domain
        ]

        reduced_domains[course_id] = filtered_domain

        if trace and removed_sections:
            removed_text = ", ".join(section_label(section) for section in removed_sections)
            print(f"  Removed from {course_id}: {removed_text}")

        if not filtered_domain:
            if trace:
                print(f"  {course_id} has no sections left. Backtracking is needed.")
            return None

    return reduced_domains


def backtrack(selected_courses, assignment, domains, depth=0, trace=False):
    """
    Recursively build a complete schedule using backtracking search.

    The important idea is that the solver only keeps a choice if that choice
    still allows the rest of the problem to be solved. When a choice creates a
    dead end, recursion returns None, the choice is undone, and the solver tries
    the next available section.
    """
    indent = "  " * depth

    if len(assignment) == len(selected_courses):
        if trace:
            print("\nAll four courses have been assigned successfully.")
        return assignment.copy()

    course = select_unassigned_course(selected_courses, assignment, domains, trace=trace)
    course_id = course["course_id"]
    ordered_sections = order_sections_by_least_constraining_value(
        course,
        selected_courses,
        assignment,
        domains,
    )

    if trace:
        ordered_text = ", ".join(section_label(section) for section in ordered_sections)
        print(f"{indent}Trying {course_id} sections in this order: {ordered_text}")

    for section in ordered_sections:
        if trace:
            print(f"{indent}Trying {course_id} {section_label(section)}...")

        if not is_section_consistent_with_assignment(assignment, section):
            if trace:
                print(f"{indent}Conflict with the current partial schedule. Skipping.")
            continue

        assignment[course_id] = {
            "course": course,
            "section": section,
        }

        if trace:
            print(f"{indent}Assigned {course_id} {section_label(section)}.")

        reduced_domains = forward_check(
            selected_courses,
            assignment,
            domains,
            course_id,
            section,
            trace=trace,
        )

        if reduced_domains is not None:
            result = backtrack(
                selected_courses,
                assignment,
                reduced_domains,
                depth=depth + 1,
                trace=trace,
            )

            if result is not None:
                return result

        # This is the actual "backtracking" moment. We undo the choice and let
        # the loop try a different section for the same course.
        if trace:
            print(f"{indent}Undoing {course_id} {section_label(section)}.")
        del assignment[course_id]

    if trace:
        print(f"{indent}No valid section worked for {course_id}.")

    return None


def solve_schedule(selected_courses, trace=True):
    """
    Find a conflict-free schedule for the selected courses, if one exists.

    This function is the public entry point used by main.py. It prepares the CSP
    domains, prints the initial state, and starts the recursive search.
    """
    domains = build_initial_domains(selected_courses)

    if trace:
        print_initial_csp_state(selected_courses, domains)

    return backtrack(selected_courses, {}, domains, trace=trace)
