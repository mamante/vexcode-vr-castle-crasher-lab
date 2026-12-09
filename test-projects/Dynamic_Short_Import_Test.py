# Dynamic Castle Crasher — candidate program
# Run in the VEXcode VR Python project environment; test in the simulator.
# Finite loop, not a castle-clearance detector.

def main():
    drivetrain.set_drive_velocity(30, PERCENT)
    drivetrain.set_turn_velocity(30, PERCENT)
    for iteration in range(8):
        if down_eye.detect(RED):
            drivetrain.drive_for(REVERSE, 200, MM)
            drivetrain.turn_for(RIGHT, 90, DEGREES)
        elif left_bumper.pressed() or right_bumper.pressed():
            drivetrain.drive_for(FORWARD, 30, MM)
        elif front_distance.found_object() and front_distance.get_distance(MM) <= 800:
            drivetrain.drive_for(FORWARD, 30, MM)
        else:
            drivetrain.turn_for(RIGHT, 15, DEGREES)
    drivetrain.stop()
    stop_project()

vr_thread(main)
