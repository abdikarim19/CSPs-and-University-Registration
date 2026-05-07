DAY_CODES = ("M", "T", "W", "TH", "F")


def parse_days(days):
    """Convert a compact day string like MWF or TTH into a set of day codes."""
    parsed_days = set()
    index = 0

    while index < len(days):
        if days[index:index + 2] == "TH":
            parsed_days.add("TH")
            index += 2
        else:
            parsed_days.add(days[index])
            index += 1

    return parsed_days


def parse_time_value(time_value):
    """Convert a time value such as 9:00 or 2:15 into minutes after midnight."""
    hour_text, minute_text = time_value.split(":")
    hour = int(hour_text)
    minute = int(minute_text)

    # The mock data uses daytime classes without AM/PM labels. Values from
    # 1:00 through 7:59 are treated as afternoon times.
    if 1 <= hour <= 7:
        hour += 12

    return hour * 60 + minute


def parse_time_interval(time_interval):
    """Convert a time range like 9:00-9:50 into start and end minutes."""
    start_text, end_text = time_interval.split("-")
    return parse_time_value(start_text), parse_time_value(end_text)


def days_overlap(first_section, second_section):
    """Return True if two sections meet on at least one common day."""
    first_days = parse_days(first_section["days"])
    second_days = parse_days(second_section["days"])
    return bool(first_days.intersection(second_days))


def times_overlap(first_section, second_section):
    """Return True if two section time intervals overlap."""
    first_start, first_end = parse_time_interval(first_section["time"])
    second_start, second_end = parse_time_interval(second_section["time"])
    return first_start < second_end and second_start < first_end


def sections_conflict(first_section, second_section):
    """Return True only when sections overlap in both meeting days and time."""
    return days_overlap(first_section, second_section) and times_overlap(
        first_section,
        second_section,
    )
