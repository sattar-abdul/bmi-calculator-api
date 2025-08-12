# BMI Calculator API with Analytics

This is a RESTful API built using Express.js to calculate Body Mass Index (BMI), categorize it, and keep basic analytics in memory such as:
- Total users
- Average BMI
- BMI category distribution

---

## Setup Instructions

1. Clone the repository
```bash
   git clone <your-repo-url>
   cd <your-project-folder>
```

2. Install dependencies
```bash
npm install
```

3. Start the server
```bash
npm start
```

The server will run at:
```
http://localhost:3000
```

---

## API Endpoints
1️. POST /bmi
Calculate BMI for a given user.

Request Body:
```json
{
  "name": "John Doe",
  "height": 1.75,
  "weight": 70
}
```

Response:
```json
{
  "name": "John Doe",
  "bmi": 22.86,
  "category": "Normal"
}
```


2. GET /analytics
Get analytics based on all previous BMI calculations.

Response:
```json
{
  "totalUsers": 3,
  "averageBMI": 23.74,
  "categoryDistribution": {
    "Underweight": 0,
    "Normal": 1,
    "Overweight": 1,
    "Obese": 1
  }
}
```

---

## Tech Stack
- Node.js + Express.js
- In-memory data storage (no database)