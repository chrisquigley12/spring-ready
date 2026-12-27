package day14;

/** Day 14: a collection with no order, where an item can appear many times. */
public interface Bag<T> {

    /** Puts one x in the bag. */
    void add(T x);

    /** Returns how many times x is in the bag. */
    int count(T x);

    /** Returns the total number of items in the bag, repeats included. */
    int size();

    /** Returns true if the bag has at least one x. */
    default boolean contains(T x) {
        throw new UnsupportedOperationException("TODO: contains");
    }

    /** Adds x to the bag n times. Throws IllegalArgumentException if n is negative. */
    default void addCopies(T x, int n) {
        throw new UnsupportedOperationException("TODO: addCopies");
    }
}
