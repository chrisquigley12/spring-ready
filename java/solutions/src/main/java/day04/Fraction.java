package day04;

/**
 * Day 4: a fraction that never changes after it is made.
 * It is always stored in lowest terms with a positive bottom, so 2/-4 is stored as -1/2 and 0/5 as 0/1.
 */
public class Fraction {
    private int top;
    private int bottom;

    /** Creates top/bottom in lowest terms. bottom is never 0. */
    public Fraction(int top, int bottom) {
        int divisor = gcd(Math.abs(top), Math.abs(bottom));
        if (bottom < 0) {
            divisor = -divisor;
        }
        this.top = top / divisor;
        this.bottom = bottom / divisor;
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
        return top + "/" + bottom;
    }

    /** Returns a new Fraction equal to this one times other. */
    public Fraction times(Fraction other) {
        return new Fraction(top * other.top, bottom * other.bottom);
    }

    /** Returns a new Fraction equal to this one plus other. */
    public Fraction plus(Fraction other) {
        return new Fraction(top * other.bottom + other.top * bottom, bottom * other.bottom);
    }

    /** Returns true if this fraction is greater than other. */
    public boolean isGreaterThan(Fraction other) {
        return top * other.bottom > other.top * bottom;
    }
}
