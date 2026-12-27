package day19;

import java.util.List;
import java.util.Objects;

/** Day 19: a month and a day. */
public class ShortDate {

    private int month;
    private int day;

    public ShortDate(int month, int day) {
        this.month = month;
        this.day = day;
    }

    /** Returns the month, a slash and a two-digit day, such as 1/07 or 12/25. */
    @Override
    public String toString() {
        throw new UnsupportedOperationException("TODO: toString");
    }

    // TODO: write equals here, with its header and @Override.

    /** Returns how many of the dates equal d. The list may contain null. Assume d is not null. */
    public static int countSame(List<ShortDate> dates, ShortDate d) {
        throw new UnsupportedOperationException("TODO: countSame");
    }

    /** Equal dates must have equal hash codes. You don't need to change this. */
    @Override
    public int hashCode() {
        return Objects.hash(month, day);
    }
}
