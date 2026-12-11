/**
 * @param {number} x
 * @return {number}
 */
var reverse = function(x) {

    let num = Math.abs(x);
    let reversed = 0;

    while (num > 0) {

        let digit = num % 10;

        if (reversed > 214748364) {
            return 0;
        }

        if (reversed === 214748364 && digit > 7) {
            return 0;
        }

        reversed = reversed * 10 + digit;

        num = Math.floor(num / 10);
    }

    reversed = reversed * Math.sign(x);

    return reversed;
};