import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Student from "@/models/student";
import Teacher from "@/models/teacher";
import SchoolClass from "@/models/schoolClass";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ success: false }, { status: 401 });

  try {
    await connectDB();

    if (user.role === "murid") {
      const student = await Student.findOne({
        $or: [{ userId: user.id }, { name: user.name }],
      }).lean();

      const schoolClass = student
        ? await SchoolClass.findOne({
            $or: [
              ...(student.classId ? [{ _id: student.classId }] : []),
              ...(student.className ? [{ name: student.className }] : []),
            ],
          }).lean()
        : null;

      return NextResponse.json({
        success: true,
        user,
        profile: {
          nis: student?.nis ?? null,
          className: student?.className ?? schoolClass?.name ?? null,
          major: student?.major ?? schoolClass?.major ?? null,
          homeroomTeacher: schoolClass?.homeroomTeacher ?? null,
        },
      });
    }

    if (user.role === "guru") {
      const teacher = await Teacher.findOne({
        $or: [{ userId: user.id }, { name: user.name }],
      }).lean();

      const homeroomClasses = teacher
        ? await SchoolClass.find({
            $or: [
              ...(teacher._id ? [{ homeroomTeacherId: teacher._id }] : []),
              { homeroomTeacher: teacher.name },
            ],
          }).lean()
        : [];

      return NextResponse.json({
        success: true,
        user,
        profile: {
          subject: teacher?.subject ?? null,
          major: teacher?.major ?? homeroomClasses[0]?.major ?? null,
          homeroomClasses: homeroomClasses.map((schoolClass) => ({
            name: schoolClass.name,
            major: schoolClass.major,
          })),
        },
      });
    }

    return NextResponse.json({ success: true, user, profile: null });
  } catch (error) {
    console.error("profile user error:", error);
    return NextResponse.json({ success: true, user, profile: null });
  }
}