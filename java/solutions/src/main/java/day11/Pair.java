package day11;

/** Day 11: two values of any two types, kept together. A Pair never changes after it is made. */
public class Pair<A, B> {
    private A first;
    private B second;

    /** Creates a pair that holds first and second. */
    public Pair(A first, B second) {
        this.first = first;
        this.second = second;
    }

    /** Returns the first value. */
    public A first() {
        return first;
    }

    /** Returns the second value. */
    public B second() {
        return second;
    }

    /** Returns a new pair with the two values the other way around. */
    public Pair<B, A> swapped() {
        return new Pair<>(second, first);
    }

    /** Returns a new pair with a different first value and the same second value. */
    public Pair<A, B> withFirst(A newFirst) {
        return new Pair<>(newFirst, second);
    }
}
