import { Types } from "mongoose";

export interface IPatient {
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  phone: string;
  condition: string;
  doctor: Types.ObjectId;
}
