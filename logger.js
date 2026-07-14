const fs = require("fs");
const logFile = "logs/results.csv";
if (!fs.existsSync("logs")) {
    fs.mkdirSync("logs");
}
if (!fs.existsSync(logFile)) {
    fs.writeFileSync(logFile, "Number,Status\n");
}
function log(number, status) {
    fs.appendFileSync(logFile, `${number},${status}\n`);
}
module.exports = log;