package day04;

/**
 * Day 4: a fraction that never changes after it is made.
 * It is always stored in lowest terms with a positive bottom, so 2/-4 is stored as -1/2 and 0/5 as 0/1.
 */
public class Fraction {
    // Declare your instance variables here.

    /** Creates top/bottom in lowest terms. bottom is never 0. */
    public Fraction(int top, int bottom) {
        throw new UnsupportedOperationException("TODO: Fraction constructor");
    }

    /** Returns the largest number that divides both a and b. Given: use it in the constructor. */
    private static int gcd(int a, int b) {
        if (b == 0) {
            return a;
        }
        return gcd(b, a % b);
    }

    /** Returns this fraction as text, such as "-1/2". */
    public String asText() {
        throw new UnsupportedOperationException("TODO: asText");
    }

    /** Returns a new Fraction equal to this one times other. */
    public Fraction times(Fraction other) {
        throw new UnsupportedOperationException("TODO: times");
    }

    /** Returns a new Fraction equal to this one plus other. */
    public Fraction plus(Fraction other) {
        throw new UnsupportedOperationException("TODO: plus");
    }

    /** Returns true if this fraction is greater than other. */
    public boolean isGreaterThan(Fraction other) {
        throw new UnsupportedOperationException("TODO: isGreaterThan");
    }
}
