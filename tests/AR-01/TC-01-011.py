"""TC-01-011 Verify every branch of the Section 7 alert decision code by calling the function directly.

TP-01-011, direct Python execution. Checks the baseline Section 7 code only, not the CR-09-B interim rules.
Run from the project root:  python tests/AR-01/TC-01-011.py
"""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "section7"))
from alert_decision import determine_alert_level  # noqa: E402

# TCS reference, river, rain, rise, sensor_ok, forecast, expected label (TCS_v1 Table 2.2.1.11)
CALLS = [
    ("TC-01-011 #1", 0, 0, 0, False, 150, "WARNING"),
    ("TC-01-011 #2", 0, 0, 0, False, 100, "NO_DATA"),
    ("TC-01-011 #3", 5.0, 70, 0, True, 0, "DANGER"),
    ("TC-01-011 #4", 4.0, 50, 0.6, True, 0, "DANGER"),
    ("TC-01-011 #5", 3.0, 30, 0, True, 0, "WATCH"),
    ("TC-01-011 #6", 2.0, 10, 0.6, True, 0, "WATCH"),  # as set by A-09
]


def call_with_trace(*args):
    """Return the label and the source lines executed inside determine_alert_level."""
    lines = []

    def tracer(frame, event, _arg):
        if frame.f_code is not determine_alert_level.__code__:
            return None
        if event == "line":
            lines.append(frame.f_lineno)
        return tracer

    sys.settrace(tracer)
    try:
        label = determine_alert_level(*args)
    finally:
        sys.settrace(None)
    return label, lines


failed = 0
for ref, river, rain, rise, sensor_ok, forecast, expected in CALLS:
    label, lines = call_with_trace(river, rain, rise, sensor_ok, forecast)
    ok = label == expected
    failed += not ok
    print(f"{'PASS' if ok else 'FAIL'}  {ref}  river={river} rain={rain} rise={rise} "
          f"sensor_ok={sensor_ok} forecast={forecast}  returned={label} expected={expected}")
    print(f"      executed lines of alert_decision.py: {lines}")

print(f"\n{len(CALLS) - failed} passed, {failed} failed")
sys.exit(1 if failed else 0)
