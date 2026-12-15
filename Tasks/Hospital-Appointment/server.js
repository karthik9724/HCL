
const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

let appointments = [];
let appointmentCount = 1000;

// Book appointment
app.post("/appointments", (req, res) => {

    const { patientName, phone, doctor, timeSlot } = req.body;

    // Validate patient details
    if (!patientName || !/^\d{10}$/.test(phone || "")) {
        return res.status(400).json({
            message: "Check your details",
            error: "Phone must be 10 digits"
        });
    }

    // Check appointment availability
    const existing = appointments.find(appointment =>
        appointment.doctor === doctor &&
        appointment.timeSlot === timeSlot
    );

    if (existing) {
        return res.status(409).json({
            message: "Slot not available",
            error: `${timeSlot} is already booked. Pick another slot.`
        });
    }

    // Create appointment
    const appointment = {
        appointmentId: "APT" + (++appointmentCount),
        patientName,
        phone,
        doctor,
        appointmentDate: "15 Dec",
        timeSlot
    };

    appointments.push(appointment);

    return res.status(201).json({
        message: "Appointment booked successfully",
        appointment
    });

});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
