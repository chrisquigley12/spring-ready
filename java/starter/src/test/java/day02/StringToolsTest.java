package day02;

import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class StringToolsTest {

    @Test
    public void countVowelsCountsEachOne() {
        assertThat(StringTools.countVowels("education")).isEqualTo(5);
        assertThat(StringTools.countVowels("aardvark")).isEqualTo(3);
        assertThat(StringTools.countVowels("rhythm")).isEqualTo(0);
    }

    @Test
    public void countVowelsHandlesTheEmptyString() {
        assertThat(StringTools.countVowels("")).isEqualTo(0);
    }

    @Test
    public void everyOtherKeepsEvenPositions() {
        assertThat(StringTools.everyOther("pencil")).isEqualTo("pni");
        assertThat(StringTools.everyOther("maple")).isEqualTo("mpe");
    }

    @Test
    public void everyOtherHandlesShortStrings() {
        assertThat(StringTools.everyOther("")).isEqualTo("");
        assertThat(StringTools.everyOther("x")).isEqualTo("x");
        assertThat(StringTools.everyOther("xy")).isEqualTo("x");
    }

    @Test
    public void squeezeShrinksRuns() {
        assertThat(StringTools.squeeze("aaabccd")).isEqualTo("abcd");
        assertThat(StringTools.squeeze("zzzz")).isEqualTo("z");
        assertThat(StringTools.squeeze("hello  there")).isEqualTo("helo there");
    }

    @Test
    public void squeezeOnlyLooksAtNeighbors() {
        assertThat(StringTools.squeeze("abab")).isEqualTo("abab");
        assertThat(StringTools.squeeze("aabaa")).isEqualTo("aba");
    }

    @Test
    public void squeezeHandlesShortStrings() {
        assertThat(StringTools.squeeze("")).isEqualTo("");
        assertThat(StringTools.squeeze("q")).isEqualTo("q");
    }
}
