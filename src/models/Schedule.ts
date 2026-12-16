
import { ScheduleStatus, ScheduleVisibility } from "@/types/schedules";
import mongoose, { Schema, Model } from "mongoose";

export interface ScheduleI {
  visibility: ScheduleVisibility;
  title?: string;
  description?: string;
  startAt: Date;
  endAt: Date;
  status?: ScheduleStatus;
  service?: string;
  location?: string;
}

const ScheduleSchema = new Schema<ScheduleI>(
  {
    visibility: {
      type: String,
      enum: ["mine", "other"],
      required: true,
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
      type: String,
      trim: true,
    },

    location: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Conditional validations
ScheduleSchema.pre("validate", function () {
  if (this.visibility === "mine") {
    if (!this.title?.trim()) {
      this.invalidate("title", "Title is required");
    }

    if (!this.status) {
      this.status = "pending";
    }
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
