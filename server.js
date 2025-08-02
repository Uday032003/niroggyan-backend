const express = require("express");
const path = require("path");
const { open } = require("sqlite");
const sqlite3 = require("sqlite3");
const cors = require("cors");
const { request } = require("http");

const app = express();
app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, "database.db");

let db = null;
const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    app.listen(3000, () => {
      console.log("Server is running at http://localhost:3000");
    });
  } catch (error) {
    console.log(`DB Error: `, error);
    process.exit(1);
  }
};

initializeDBAndServer();

app.get("/doctors/", async (request, response) => {
  const getDoctorsQuery = `
  SELECT 
  *
  FROM
  doctors;`;
  const doctorsArray = await db.all(getDoctorsQuery);
  response.send(doctorsArray);
});

app.get("/doctors/:doctorId", async (request, response) => {
  const { doctorId } = request.params;
  const getDoctorQuery = `
  SELECT
  *
  FROM
  doctors
  WHERE
  id=${doctorId}`;
  const doctor = await db.get(getDoctorQuery);
  response.send(doctor);
});
