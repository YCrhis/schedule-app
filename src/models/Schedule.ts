
import { ScheduleStatus } from "@/types/schedules";
import mongoose, { Schema, Model } from "mongoose";
import {
  APPOINTMENT_TIME_ERROR,
  isAppointmentWithinBusinessHours,
} from "@/helpers/appointmentTime";
import "./Service";

export interface ScheduleI {
  userId: object;
  title?: string;
  description?: string;
  startAt: Date;
  endAt: Date;
  status?: ScheduleStatus;
  service?: string;
  location?: string;
  clientName: string;
  accessPasswordHash?: string;
}

const ScheduleSchema = new Schema<ScheduleI>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    startAt: {
      type: Date,
      required: true,
    },

    endAt: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
    },

    service: {
      type: Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },

    location: {
      type: String,
      trim: true,
    },

    clientName: {
      type: String,
      required: true,
    },

    accessPasswordHash: {
      type: String,
      select: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);


ScheduleSchema.pre("validate", function () {
  if (
    this.startAt &&
    this.endAt &&
    !isAppointmentWithinBusinessHours(this.startAt, this.endAt)
  ) {
    this.invalidate("startAt", APPOINTMENT_TIME_ERROR);
  }

  if (
    this.startAt &&
    this.endAt &&
    this.endAt <= this.startAt
  ) {
    this.invalidate(
      "endAt",
      "End date must be after start date"
    );
  }
});

const Schedule: Model<ScheduleI> =
  mongoose.models.Schedule ||
  mongoose.model<ScheduleI>("Schedule", ScheduleSchema);

export default Schedule;
