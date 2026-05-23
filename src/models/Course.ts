import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const CourseSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      required: true,
    },
    description: { type: String, default: "" },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export type CourseDoc = InferSchemaType<typeof CourseSchema> & { _id: mongoose.Types.ObjectId };

export const Course: Model<CourseDoc> =
  mongoose.models.Course ?? mongoose.model<CourseDoc>("Course", CourseSchema);
