require("dotenv").config();
console.log("Token:", process.env.ACCESS_TOKEN);
console.log("Phone ID:", process.env.PHONE_NUMBER_ID);

const axios = require("axios");
const readCSV = require("./utils/csvReader");
const log = require("./utils/logger");
const TOKEN = process.env.ACCESS_TOKEN;
const PHONE_ID = process.env.PHONE_NUMBER_ID;
const MESSAGE = "Hello from our company.";

async function sendMessage(number) {
    try {
        await axios.post(
            `https://graph.facebook.com/v23.0/${PHONE_ID}/messages`,
            {
                messaging_product: "whatsapp",
                to: number,
                type: "text",
                text: {
                    body: MESSAGE
                }
            },
            {
                  headers: {

                    Authorization: `Bearer ${TOKEN}`,

                    "Content-Type": "application/json"

                }

            }

        );
        console.log(number + " Success");
        log(number, "Success");
    } catch (err) {
    console.log("Number:", number);
    console.log("Status:", err.response?.status);
    console.log("Error:", err.response?.data || err.message);

    log(number, "Failed");
}
}
async function main() {
    const numbers = await readCSV("numbers.csv");
    console.log(numbers);
    for (const number of numbers) {
        await sendMessage(number);
        await new Promise(r => setTimeout(r, 1000));
    }
}
main();