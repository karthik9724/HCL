
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

let orderId = 1001;

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.post("/bill", (req, res) => {

    const { studentName, biryani, dosa, tea } = req.body;

    const subtotal =
        biryani * 120 +
        dosa * 60 +
        tea * 15;

    const gst = subtotal * 0.05;
    const total = subtotal + gst;

    const bill = {
        orderId: "ORD-" + orderId++,
        studentName,
        items: [
            { name: "Veg biryani", quantity: biryani, price: 120 },
            { name: "Masala dosa", quantity: dosa, price: 60 },
            { name: "Tea", quantity: tea, price: 15 }
        ],
        subtotal,
        gst,
        total
    };

    res.status(201).json(bill);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
