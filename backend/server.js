const express = require("express");
const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

// Persistent inventory storage
const inventoryPath = path.join(__dirname, "inventory.json");

// Load inventory from JSON file
function loadInventory() {
    try {
        return JSON.parse(fs.readFileSync(inventoryPath, "utf8"));
    } catch (error) {
        console.error("Could not load inventory:", error.message);
        process.exit(1);
    }
}

// Save updated inventory to JSON file
function saveInventory() {
    fs.writeFileSync(
        inventoryPath,
        JSON.stringify(products, null, 4),
        "utf8"
    );
}

// Product catalog
let products = loadInventory();

// Display products
app.get("/api/products", (req, res) => {
    res.json(products);
});

// Process customer orders using COBOL
app.post("/api/orders", (req, res) => {
    const { quantities } = req.body;

    if (
        !Array.isArray(quantities) ||
        quantities.length !== 4 ||
        quantities.some(q => !Number.isInteger(q) || q < 0 || q > 999) ||
        quantities.every(q => q === 0)
    ) {
        return res.status(400).json({
            error: "Please enter valid order quantities."
        });
    }

    // Check available inventory before processing
for (let i = 0; i < products.length; i++) {
    if (quantities[i] > products[i].stock) {
        return res.status(400).json({
            error: `Insufficient stock for ${products[i].name}. Available stock: ${products[i].stock}.`
        });
    }
}

    const cobolPath = path.join(
        __dirname,
        "../cobol/order_processor"
    );

    const cobol = spawn(cobolPath);

    let output = "";
    let errorOutput = "";

    cobol.stdout.on("data", data => {
        output += data.toString();
    });

    cobol.stderr.on("data", data => {
        errorOutput += data.toString();
    });

    cobol.on("error", error => {
        res.status(500).json({
            error: "Could not start COBOL processor."
        });
    });

    cobol.on("close", code => {
    if (code !== 0) {
        return res.status(500).json({
            error: errorOutput || "COBOL processing failed."
        });
    }

    if (output.includes("ERROR|")) {
        return res.status(400).json({
            error: output.trim()
        });
    }

    const lines = output.trim().split("\n");

    const items = lines
        .filter(line => line.startsWith("ITEM|"))
        .map(line => {
            const parts = line.split("|");

            return {
                id: Number(parts[1]),
                name: parts[2],
                quantity: Number(parts[3]),
                price: Number(parts[4]),
                subtotal: Number(parts[5])
            };
        });

    const totalLine = lines.find(line =>
        line.startsWith("TOTAL|")
    );

    if (!totalLine) {
        return res.status(500).json({
            error: "Invalid response from COBOL."
        });
    }

    const total = Number(totalLine.split("|")[1]);

    // Deduct purchased quantities from inventory
for (let i = 0; i < products.length; i++) {
    products[i].stock -= quantities[i];
}

// Save updated inventory permanently
saveInventory();

    // Return successful order details
    res.json({
        message: "Order processed successfully!",
        items,
        total: total,
        updatedProducts: products
    });
}); // IMPORTANT: Close the COBOL close callback here

// Send quantities to COBOL
cobol.stdin.write(
    quantities.map(q => String(q).padStart(3, "0")).join("\n") + "\n"
);

cobol.stdin.end();
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Cheesecake Haven API running on port ${PORT}`);
});