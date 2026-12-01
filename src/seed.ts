import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);


import connectDB from "./config/db";
import createAdmin from "./modules/auth/auth.seed";
import dotenv from "dotenv";

dotenv.config();

const seedAdmin = async () => {
  await connectDB();
  await createAdmin();
  process.exit(0);
};

seedAdmin();
