package day21;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** Day 21: keeps track of who is in the same group of friends. */
public class FriendGroups {

    /** Each person's group. Everyone in a group maps to the same list object. */
    private Map<String, List<String>> groupOf = new HashMap<>();
    // Add another field if it helps.

    /** Adds a person in a group of their own. Does nothing if they are already here. */
    public void arrive(String name) {
        throw new UnsupportedOperationException("TODO: arrive");
    }

    /** Joins the groups of a and b. Throws IllegalArgumentException if either hasn't arrived. */
    public void befriend(String a, String b) {
        throw new UnsupportedOperationException("TODO: befriend");
    }

    /** Returns true if a and b are in one group. Throws IllegalArgumentException if either hasn't arrived. */
    public boolean sameGroup(String a, String b) {
        throw new UnsupportedOperationException("TODO: sameGroup");
    }

    /** Returns how many people are in this person's group. Throws IllegalArgumentException if they aren't here. */
    public int groupSize(String name) {
        throw new UnsupportedOperationException("TODO: groupSize");
    }

    /** Returns the number of groups. */
    public int groupCount() {
        throw new UnsupportedOperationException("TODO: groupCount");
    }
}
