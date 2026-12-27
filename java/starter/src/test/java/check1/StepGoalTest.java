package check1;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class StepGoalTest {

    @Test
    public void daysMetCountsDaysAtOrAboveTheGoal() {
        StepGoal s = new StepGoal(8000);
        s.record(9000);
        s.record(7999);
        s.record(8000);
        assertThat(s.daysMet()).isEqualTo(2);
    }

    @Test
    public void aNewTrackerHasNothing() {
        StepGoal s = new StepGoal(8000);
        assertThat(s.daysMet()).isEqualTo(0);
        assertThat(s.currentStreak()).isEqualTo(0);
    }

    @Test
    public void currentStreakEndsWithTheLatestDay() {
        StepGoal s = new StepGoal(100);
        s.record(150);
        s.record(150);
        s.record(150);
        s.record(20);
        assertWithMessage("a missed day resets the streak").that(s.currentStreak()).isEqualTo(0);
        s.record(100);
        s.record(300);
        assertThat(s.currentStreak()).isEqualTo(2);
    }

    @Test
    public void trackersDoNotShareDaysOrGoals() {
        StepGoal easy = new StepGoal(10);
        StepGoal hard = new StepGoal(1000);
        easy.record(500);
        hard.record(500);
        assertThat(easy.daysMet()).isEqualTo(1);
        assertThat(hard.daysMet()).isEqualTo(0);
    }

    @Test
    public void howManyCreatedCountsEveryTracker() {
        int before = StepGoal.howManyCreated();
        new StepGoal(1);
        new StepGoal(2);
        assertThat(StepGoal.howManyCreated() - before).isEqualTo(2);
    }
}
