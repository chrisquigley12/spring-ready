package check1;

import java.util.ArrayList;
import java.util.List;

/** Checkpoint 1: tracks daily step counts against a goal. */
public class StepGoal {
    // Declare your variables here. One of them is shared by every StepGoal.

    /** Creates a tracker with this daily goal and no days recorded. */
    public StepGoal(int goal) {
        throw new UnsupportedOperationException("TODO: StepGoal constructor");
    }

    /** Records the step count for the next day. */
    public void record(int steps) {
        throw new UnsupportedOperationException("TODO: record");
    }

    /** Returns how many recorded days had at least goal steps. */
    public int daysMet() {
        throw new UnsupportedOperationException("TODO: daysMet");
    }

    /** Returns how many days in a row, ending with the latest day, met the goal. */
    public int currentStreak() {
        throw new UnsupportedOperationException("TODO: currentStreak");
    }

    /** Returns how many StepGoal objects have been created since the program started. */
    public static int howManyCreated() {
        throw new UnsupportedOperationException("TODO: howManyCreated");
    }
}
