const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("XYP Quantum AI Backend Running");
});

app.get("/api/company", (req, res) => {
  res.json({
    name: "XYP QUANTUM AI SYSTEMS PRIVATE LIMITED",
    tagline: "Empowering Businesses with Intelligent AI Systems",
    description:
      "We build AI-driven and quantum-inspired systems to accelerate digital transformation.",
    email: "contact@xypquantumai.com",
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
