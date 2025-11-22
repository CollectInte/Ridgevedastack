// db.js
import { createConnection } from "mysql2";

const db = createConnection({
    host: "199.231.188.134",
    user: "myuser",
    password: "ridgeveda",
    database: "ridgeveda",
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error("❌ Database connection failed:", err.message);
        return;
    }
    console.log("✅ Database connected successfully");
});

export default db;
