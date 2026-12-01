import express from "express";
import cors from "cors";
import notFound from "./middlewares/notfound";
import globalErrorHandler from "./middlewares/globalErrorHandler";
import doctorRouter from "./modules/doctor/doctor.route";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Doctor Tracker API is running!",
  });
});

// Routes
app.use("/api/doctors", doctorRouter);

app.use(notFound);

app.use(globalErrorHandler);

export default app;
