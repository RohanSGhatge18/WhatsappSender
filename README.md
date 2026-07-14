# WhatsAppSender Automation

A Node.js application that reads WhatsApp mobile numbers from a CSV file, processes the list, and demonstrates the workflow for sending a common message using the WhatsApp Business Platform. The project is organized with a modular structure, supports configuration through environment variables, and logs processing results.

---

## Features

- Read WhatsApp numbers from a CSV file.
- Load configuration using environment variables.
- Process phone numbers sequentially.
- Log success and failure status.
- Modular and maintainable project structure.
- Easy to customize and extend.

---

## Project Structure

```
WhatsappSender/
│
├── app.js
├── package.json
├── .env
├── numbers.csv
├── logs/
│     └── results.csv
└── utils/
      ├── csvReader.js
      └── logger.js
```

---

## Technologies Used

- Node.js
- JavaScript
- Axios
- csv-parser
- dotenv

---

## Installation

Clone the repository.

```bash
git clone https://github.com/your-username/WhatsappSender.git
```

Navigate to the project folder.

```bash
cd WhatsappSender
```

Install dependencies.

```bash
npm install
```

---

## Configuration

Create a `.env` file in the project root.

Example:

```env
ACCESS_TOKEN=YOUR_ACCESS_TOKEN
PHONE_NUMBER_ID=YOUR_PHONE_NUMBER_ID
```

Replace the placeholder values with your development credentials when available.

---

## Input File

Create a `numbers.csv` file.

Example:

```csv
number
919876543210
919123456789
918888888888
```

---

## Running the Project

Run the application using:

```bash
node app.js
```

or

```bash
npm start
```

---

## Output

Processing results are written to:

```
logs/results.csv
```

Example:

```csv
Number,Status
919876543210,Success
919123456789,Failed
```

---

## Workflow

```
Start Application
        │
        ▼
Load Environment Variables
        │
        ▼
Read numbers.csv
        │
        ▼
Process Each Number
        │
        ▼
Record Success or Failure
        │
        ▼
Generate Log File
```

---

## Dependencies

- axios
- csv-parser
- dotenv

Install all dependencies using:

```bash
npm install
```

---

## Future Enhancements

- Excel (.xlsx) support
- Retry mechanism for failed requests
- Better error handling
- Progress indicator
- Batch processing
- Configuration management improvements
- Enhanced logging

---

## Author

**Rohan S Ghatge**

---

## License

This project is provided for educational and learning purposes.
