package day04;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class PlaylistTest {

    @Test
    public void newPlaylistIsEmpty() {
        Playlist p = new Playlist("Focus");
        assertThat(p.name()).isEqualTo("Focus");
        assertThat(p.songCount()).isEqualTo(0);
        assertThat(p.totalSeconds()).isEqualTo(0);
        assertThat(p.longestTitle()).isNull();
    }

    @Test
    public void addKeepsTrackOfSongs() {
        Playlist p = new Playlist("Focus");
        p.add("Slow Rain", 200);
        p.add("Lanterns", 145);
        assertThat(p.songCount()).isEqualTo(2);
        assertThat(p.totalSeconds()).isEqualTo(345);
    }

    @Test
    public void longestTitleComparesLengths() {
        Playlist p = new Playlist("Walk");
        p.add("Lanterns", 145);
        assertThat(p.longestTitle()).isEqualTo("Lanterns");
        p.add("Slow Rain", 200);
        p.add("Two Rivers", 200);
        p.add("Hum", 90);
        assertWithMessage("the earlier song wins a tie").that(p.longestTitle()).isEqualTo("Slow Rain");
    }

    @Test
    public void twoPlaylistsDoNotShareSongs() {
        Playlist first = new Playlist("First");
        Playlist second = new Playlist("Second");
        first.add("Hum", 90);
        assertWithMessage("adding to one playlist changed another. Is a variable static by mistake?")
                .that(second.songCount()).isEqualTo(0);
        assertThat(first.name()).isEqualTo("First");
    }

    @Test
    public void longerReturnsOneOfItsArguments() {
        Playlist short1 = new Playlist("Short");
        short1.add("Hum", 90);
        Playlist long1 = new Playlist("Long");
        long1.add("Slow Rain", 200);
        assertThat(Playlist.longer(short1, long1)).isSameInstanceAs(long1);
        assertThat(Playlist.longer(long1, short1)).isSameInstanceAs(long1);
    }

    @Test
    public void longerReturnsTheFirstWhenEqual() {
        Playlist a = new Playlist("A");
        Playlist b = new Playlist("B");
        assertThat(Playlist.longer(a, b)).isSameInstanceAs(a);
    }
}
