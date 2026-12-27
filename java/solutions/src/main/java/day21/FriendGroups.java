package day21;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** Day 21: keeps track of who is in the same group of friends. */
public class FriendGroups {

    /** Each person's group. Everyone in a group maps to the same list object. */
    private Map<String, List<String>> groupOf = new HashMap<>();
    private int groupCount = 0;

    /** Adds a person in a group of their own. Does nothing if they are already here. */
    public void arrive(String name) {
        if (groupOf.containsKey(name)) {
            return;
        }
        List<String> group = new ArrayList<>();
        group.add(name);
        groupOf.put(name, group);
        groupCount += 1;
    }

    /** Joins the groups of a and b. Throws IllegalArgumentException if either hasn't arrived. */
    public void befriend(String a, String b) {
        List<String> smaller = find(a);
        List<String> bigger = find(b);
        if (smaller == bigger) {
            return;
        }
        if (smaller.size() > bigger.size()) {
            List<String> temp = smaller;
            smaller = bigger;
            bigger = temp;
        }
        for (String person : smaller) {
            bigger.add(person);
            groupOf.put(person, bigger);
        }
        groupCount -= 1;
    }

    /** Returns true if a and b are in one group. Throws IllegalArgumentException if either hasn't arrived. */
    public boolean sameGroup(String a, String b) {
        return find(a) == find(b);
    }

    /** Returns how many people are in this person's group. Throws IllegalArgumentException if they aren't here. */
    public int groupSize(String name) {
        return find(name).size();
    }

    /** Returns the number of groups. */
    public int groupCount() {
        return groupCount;
    }

    /** Returns the list for this person's group, or throws if they haven't arrived. */
    private List<String> find(String name) {
        List<String> group = groupOf.get(name);
        if (group == null) {
            throw new IllegalArgumentException(name + " hasn't arrived");
        }
        return group;
    }
}
