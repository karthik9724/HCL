
# Hospital Appointment Booking System

## About the Project

Hospital Appointment Booking is a simple web-based application developed using HTML, CSS, JavaScript, Node.js, and Express.js.

It allows patients to enter their details, select a doctor, choose an appointment time, and book appointments.

## Features

- Enter patient name and phone number.
- Validate 10-digit phone numbers.
- Display available doctors with their specializations.
- Select an appointment time.
- Generate a unique appointment ID.
- Prevent duplicate appointments for the same doctor and time slot.
- Display appropriate HTTP response status codes.
- Show appointment booking confirmation.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js

## Available Doctors

| Doctor Name | Specialization |
|---|---|
| Dr. Anjali Rao | Cardiology |
| Dr. Vikram Reddy | Neurology |
| Dr. Meera Sharma | Dermatology |
| Dr. Arjun Varma | Orthopedics |
| Dr. Kavya Nair | Pediatrics |

## Appointment Time Slots

- 10:00 AM
- 11:00 AM
- 12:00 PM
- 2:00 PM
- 3:00 PM
- 4:00 PM
- 5:00 PM

## Output Screens

### 1. Successful Appointment Booking

![Successful Booking](screenshots/success.png)

### 2. Error Responses

![Error Responses](screenshots/errors.png)

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 201 Created | Appointment booked successfully |
| 400 Bad Request | Invalid patient details or phone number |
| 409 Conflict | Appointment slot already booked |

## Project Structure

```text
Hospital-Appointment/
│
├── index.html
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
│
└── screenshots/
    ├── success.png
    └── errors.png
```

## Learning Outcomes

Through this project, I learned:

- Creating a frontend using HTML, CSS, and JavaScript.
- Building a backend using Node.js and Express.js.
- Connecting frontend and backend.
- Sending and receiving data using Fetch API.
- Validating patient details.
- Handling HTTP status codes.
- Managing appointment bookings using JavaScript arrays.
