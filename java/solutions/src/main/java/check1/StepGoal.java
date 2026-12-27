package check1;

import java.util.ArrayList;
import java.util.List;

/** Checkpoint 1: tracks daily step counts against a goal. */
public class StepGoal {
    private static int created = 0;
    private int goal;
    private List<Integer> days;

    /** Creates a tracker with this daily goal and no days recorded. */
    public StepGoal(int goal) {
        this.goal = goal;
        this.days = new ArrayList<>();
        created += 1;
    }

    /** Records the step count for the next day. */
    public void record(int steps) {
        days.add(steps);
    }

    /** Returns how many recorded days had at least goal steps. */
    public int daysMet() {
        int count = 0;
        for (int steps : days) {
            if (steps >= goal) {
                count += 1;
            }
        }
        return count;
    }

    /** Returns how many days in a row, ending with the latest day, met the goal. */
    public int currentStreak() {
        int streak = 0;
        for (int steps : days) {
            if (steps >= goal) {
                streak += 1;
            } else {
                streak = 0;
            }
        }
        return streak;
    }

    /** Returns how many StepGoal objects have been created since the program started. */
    public static int howManyCreated() {
        return created;
    }
}
