package day19;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

public class ShortDateTest {

    @Test
    public void toStringPadsTheDay() {
        assertThat(new ShortDate(1, 7).toString()).isEqualTo("1/07");
        assertThat(new ShortDate(12, 25).toString()).isEqualTo("12/25");
        assertThat(new ShortDate(3, 10).toString()).isEqualTo("3/10");
        assertThat(new ShortDate(11, 9).toString()).isEqualTo("11/09");
    }

    @Test
    public void equalWhenBothFieldsMatch() {
        ShortDate a = new ShortDate(1, 18);
        assertThat(a.equals(new ShortDate(1, 18))).isTrue();
        assertThat(a.equals(a)).isTrue();
        assertWithMessage("different day").that(a.equals(new ShortDate(1, 17))).isFalse();
        assertWithMessage("different month").that(a.equals(new ShortDate(2, 18))).isFalse();
        assertWithMessage("month and day swapped").that(new ShortDate(1, 2).equals(new ShortDate(2, 1))).isFalse();
        assertWithMessage("two equal dates with a new object each time")
                .that(new ShortDate(5, 5).equals(new ShortDate(5, 5))).isTrue();
    }

    @Test
    public void containsUsesYourEquals() {
        List<ShortDate> dates = List.of(new ShortDate(1, 1), new ShortDate(2, 2));
        assertWithMessage("contains only finds it if you override equals(Object)")
                .that(dates.contains(new ShortDate(2, 2))).isTrue();
        assertThat(dates.contains(new ShortDate(2, 3))).isFalse();
    }

    @Test
    public void nullAndOtherTypes() {
        Object date = new ShortDate(1, 7);
        assertThat(date.equals(new ShortDate(1, 7))).isTrue();
        assertThat(date.equals(null)).isFalse();
        assertThat(date.equals("1/07")).isFalse();
        assertThat(date.equals(107)).isFalse();
    }

    @Test
    public void countSameSkipsNull() {
        List<ShortDate> dates = Arrays.asList(new ShortDate(1, 7), null, new ShortDate(1, 7), new ShortDate(1, 8));
        assertThat(ShortDate.countSame(dates, new ShortDate(1, 7))).isEqualTo(2);
        assertThat(ShortDate.countSame(dates, new ShortDate(9, 9))).isEqualTo(0);
        assertThat(ShortDate.countSame(List.of(), new ShortDate(1, 7))).isEqualTo(0);
    }
}
