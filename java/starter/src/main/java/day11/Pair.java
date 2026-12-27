package day11;

/** Day 11: two values of any two types, kept together. A Pair never changes after it is made. */
public class Pair<A, B> {
    // Declare your instance variables here. Their types are A and B.

    /** Creates a pair that holds first and second. */
    public Pair(A first, B second) {
        throw new UnsupportedOperationException("TODO: Pair constructor");
    }

    /** Returns the first value. */
    public A first() {
        throw new UnsupportedOperationException("TODO: first");
    }

    /** Returns the second value. */
    public B second() {
        throw new UnsupportedOperationException("TODO: second");
    }

    /** Returns a new pair with the two values the other way around. */
    public Pair<B, A> swapped() {
        throw new UnsupportedOperationException("TODO: swapped");
    }

    /** Returns a new pair with a different first value and the same second value. */
    public Pair<A, B> withFirst(A newFirst) {
        throw new UnsupportedOperationException("TODO: withFirst");
    }
}
