/**
 * Idempotent seed: learning paths + admin user.
 * Deprecates first-gen course slugs, upserts v2 multi-module catalog.
 * Run: npm run seed  (Node 18+, Mongo reachable, .env with MONGODB_URI)
 */
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { Course } from "../src/models/Course";
import { ModuleModel } from "../src/models/Module";
import { Lesson } from "../src/models/Lesson";
import { User } from "../src/models/User";
import { DEPRECATED_COURSE_SLUGS, LEARNING_PATH } from "./learning-catalog";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Set MONGODB_URI");
  process.exit(1);
}

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected");

  const adminEmail = "admin@stocklearn.local";
  const adminPass = "Admin12345678";
  const hash = await bcrypt.hash(adminPass, 12);
  await User.findOneAndUpdate(
    { email: adminEmail },
    { $setOnInsert: { email: adminEmail, passwordHash: hash, name: "Platform Admin", role: "admin" } },
    { upsert: true }
  );
  console.log("Admin user:", adminEmail, "/", adminPass);

  const dep = await Course.updateMany(
    { slug: { $in: DEPRECATED_COURSE_SLUGS } },
    { $set: { published: false } }
  );
  if (dep.modifiedCount) console.log("Deprecated legacy courses:", dep.modifiedCount);

  for (const path of LEARNING_PATH) {
    const course = await Course.findOneAndUpdate(
      { slug: path.course.slug },
      { $set: { ...path.course, published: true } },
      { upsert: true, new: true }
    );

    for (const mod of path.modules) {
      const moduleDoc = await ModuleModel.findOneAndUpdate(
        { courseId: course._id, slug: mod.slug },
        {
          $set: {
            courseId: course._id,
            title: mod.title,
            slug: mod.slug,
            order: mod.order,
          },
        },
        { upsert: true, new: true }
      );

      for (const L of mod.lessons) {
        await Lesson.findOneAndUpdate(
          { moduleId: moduleDoc._id, slug: L.slug },
          {
            $set: {
              moduleId: moduleDoc._id,
              title: L.title,
              slug: L.slug,
              excerpt: L.excerpt,
              contentMd: L.contentMd,
              chartSeries: L.chartSeries ?? [],
              examples: L.examples ?? [],
              quiz: { questions: L.quiz },
              order: L.order,
              estimatedMinutes: 6 + Math.min(L.order, 8),
              published: true,
            },
          },
          { upsert: true }
        );
      }
    }
    console.log("Seeded path:", path.course.slug, "—", path.modules.length, "modules");
  }

  await mongoose.disconnect();
  console.log("Done");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
