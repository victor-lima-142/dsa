void main() {
    IO.println("Hello and welcome!");

    for (int i = 1; i <= 5; i++) {
        IO.println("i = " + i);
    }
}

String longestPalindrome(String s) {
    if (s.length() < 2) {
        return s;
    }

    int len = s.length();
    int start, maxLength = 0;
    for (int i = 0; i < len; i++) {
        expandAroundCenter(i, i);
        expandAroundCenter(i, i + 1);
    }

}

void expandAroundCenter(int left, int right) {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
        if (right - left + 1 > maxLength) {
            start = left;
            maxLength = right - left + 1;
        }
        left--;
        right++;
    }
}

/*
* function longestPalindrome(s: string): string {
    if (s.length <= 1) return s;

    let start = 0, maxLength = 1;

    function expandAroundCenter(left: number, right: number) {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            if (right - left + 1 > maxLength) {
                start = left;
                maxLength = right - left + 1;
            }
            left--;
            right++;
        }
    }

    for (let i = 0; i < s.length; i++) {
        expandAroundCenter(i, i);
        expandAroundCenter(i, i + 1);
    }

    return s.substring(start, start + maxLength);
}
* */
