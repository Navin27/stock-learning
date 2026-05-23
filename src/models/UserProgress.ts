import mongoose, { Schema, type InferSchemaType, type Model, type Types } from "mongoose";

/**
 * Per-user lesson progress + bookmarks + latest quiz score.
 */
const UserProgressSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    lessonId: { type: Schema.Types.ObjectId, ref: "Lesson", required: true, index: true },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date },
    quizScore: { type: Number },
    bookmarked: { type: Boolean, default: false },
  },
  { timestamps: true }
);

UserProgressSchema.index({ userId: 1, lessonId: 1 }, { unique: true });

export type UserProgressDoc = InferSchemaType<typeof UserProgressSchema> & {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  lessonId: Types.ObjectId;
};

export const UserProgress: Model<UserProgressDoc> =
  mongoose.models.UserProgress ??
  mongoose.model<UserProgressDoc>("UserProgress", UserProgressSchema);
