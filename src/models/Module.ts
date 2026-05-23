import mongoose, { Schema, type InferSchemaType, type Model, type Types } from "mongoose";

const ModuleSchema = new Schema(
  {
    courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true, index: true },
    title: { type: String, required: true },
    slug: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ModuleSchema.index({ courseId: 1, slug: 1 }, { unique: true });

export type ModuleDoc = InferSchemaType<typeof ModuleSchema> & {
  _id: Types.ObjectId;
  courseId: Types.ObjectId;
};

export const ModuleModel: Model<ModuleDoc> =
  mongoose.models.Module ?? mongoose.model<ModuleDoc>("Module", ModuleSchema);
