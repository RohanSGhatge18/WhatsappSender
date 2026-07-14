const fs = require("fs");
const csv = require("csv-parser");

function readCSV(filePath) {
    return new Promise((resolve, reject) => {
        const numbers = [];
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row) => {
                numbers.push(row.number);
            })
            .on("end", () => {

                resolve(numbers);
            })
            .on("error", reject);
    });
}
module.exports = readCSV;