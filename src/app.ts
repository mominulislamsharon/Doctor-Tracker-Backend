import express from "express";
import cors from "cors";
import notFound from "./middlewares/notfound";
import globalErrorHandler from "./middlewares/globalErrorHandler";
import doctorRouter from "./modules/doctor/doctor.route";
import patientRouter from "./modules/patient/patient.route";
import dashboardRouter from "./modules/dashboard/dashboard.route";
import authRouter from "./modules/auth/auth.route";
import authenticateAdmin from "./middlewares/auth";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Doctor Tracker API is running!",
  });
});

// Routes Doctors
app.use("/api/doctors", authenticateAdmin, doctorRouter);

// Routes Patients
app.use("/api/patients", authenticateAdmin, patientRouter);

//dashboard
app.use("/api/dashboard", authenticateAdmin, dashboardRouter);

// admin route
app.use("/api/auth", authRouter);

app.use(notFound);

app.use(globalErrorHandler);

export default app;
