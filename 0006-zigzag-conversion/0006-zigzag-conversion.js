/**
 * @param {string} s
 * @param {number} numRows
 * @return {string}
 */
var convert = function(s, numRows) {

    if (numRows === 1 || numRows >= s.length) {
        return s;
    }

    let rows = [];

    for (let i = 0; i < numRows; i++) {
        rows.push("");
    }

    let currentRow = 0;
    let direction = 1;

    for (let char of s) {

        rows[currentRow] += char;

        if (currentRow === 0) {
            direction = 1;
        }

        if (currentRow === numRows - 1) {
            direction = -1;
        }

        currentRow += direction;
    }

    return rows.join("");
};