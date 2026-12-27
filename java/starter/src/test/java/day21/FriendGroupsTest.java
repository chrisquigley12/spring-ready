package day21;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static java.time.Duration.ofSeconds;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import org.junit.jupiter.api.Test;

public class FriendGroupsTest {

    private static FriendGroups with(String... names) {
        FriendGroups g = new FriendGroups();
        for (String name : names) {
            g.arrive(name);
        }
        return g;
    }

    @Test
    public void everyoneStartsAlone() {
        FriendGroups g = with("Ana", "Bo", "Cy");
        assertThat(g.groupCount()).isEqualTo(3);
        assertThat(g.groupSize("Ana")).isEqualTo(1);
        assertThat(g.sameGroup("Ana", "Bo")).isFalse();
        assertThat(g.sameGroup("Ana", "Ana")).isTrue();
        assertThat(new FriendGroups().groupCount()).isEqualTo(0);
    }

    @Test
    public void friendsOfFriendsAreOneGroup() {
        FriendGroups g = with("Ana", "Bo", "Cy", "Di", "Ed");
        g.befriend("Ana", "Bo");
        g.befriend("Cy", "Di");
        assertThat(g.sameGroup("Bo", "Cy")).isFalse();
        g.befriend("Di", "Ana");
        assertWithMessage("Bo and Cy are connected through Ana and Di").that(g.sameGroup("Bo", "Cy")).isTrue();
        for (String name : new String[] {"Ana", "Bo", "Cy", "Di"}) {
            assertWithMessage("size of %s's group", name).that(g.groupSize(name)).isEqualTo(4);
            assertThat(g.sameGroup(name, "Ed")).isFalse();
        }
        assertThat(g.groupSize("Ed")).isEqualTo(1);
        assertThat(g.groupCount()).isEqualTo(2);
    }

    @Test
    public void joiningTwiceChangesNothing() {
        FriendGroups g = with("Ana", "Bo", "Cy");
        g.befriend("Ana", "Bo");
        g.befriend("Bo", "Ana");
        g.befriend("Ana", "Ana");
        assertThat(g.groupCount()).isEqualTo(2);
        assertThat(g.groupSize("Ana")).isEqualTo(2);
    }

    @Test
    public void arrivingTwiceKeepsTheGroup() {
        FriendGroups g = with("Ana", "Bo");
        g.befriend("Ana", "Bo");
        g.arrive("Ana");
        assertWithMessage("arriving again must not leave the group").that(g.sameGroup("Ana", "Bo")).isTrue();
        assertThat(g.groupCount()).isEqualTo(1);
    }

    @Test
    public void peopleCanArriveLater() {
        FriendGroups g = with("Ana", "Bo");
        g.befriend("Ana", "Bo");
        g.arrive("Cy");
        g.befriend(new String("Cy"), new String("Bo"));
        assertThat(g.groupSize("Ana")).isEqualTo(3);
        assertThat(g.groupCount()).isEqualTo(1);
    }

    @Test
    public void strangersAreRejected() {
        FriendGroups g = with("Ana");
        assertThrows(IllegalArgumentException.class, () -> g.befriend("Ana", "Zed"));
        assertThrows(IllegalArgumentException.class, () -> g.befriend("Zed", "Ana"));
        assertThrows(IllegalArgumentException.class, () -> g.sameGroup("Zed", "Ana"));
        assertThrows(IllegalArgumentException.class, () -> g.groupSize("Zed"));
        assertThat(g.groupCount()).isEqualTo(1);
        assertThat(g.groupSize("Ana")).isEqualTo(1);
    }

    @Test
    public void movesTheSmallerGroup() {
        int n = 100_000;
        FriendGroups g = new FriendGroups();
        for (int i = 0; i < n; i += 1) {
            g.arrive("p" + i);
        }
        assertTimeoutPreemptively(ofSeconds(5), () -> {
            for (int i = 2; i < n; i += 2) {
                g.befriend("p0", "p" + i);
            }
            for (int i = 1; i < n; i += 2) {
                g.befriend("p" + i, "p0");
            }
        }, "befriend took too long. Move the smaller group into the bigger one.");
        assertThat(g.groupCount()).isEqualTo(1);
        assertThat(g.groupSize("p7")).isEqualTo(n);
    }
}
