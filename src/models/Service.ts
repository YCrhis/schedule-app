import mongoose, { Schema, Model } from "mongoose";

export interface Service {
    name: string;
    description?: string;
    isActive: boolean;
}

const ServiceSchema = new Schema<Service>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        }
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

const Service: Model<Service> =
    mongoose.models.Service ||
    mongoose.model<Service>("Service", ServiceSchema);

export default Service;
