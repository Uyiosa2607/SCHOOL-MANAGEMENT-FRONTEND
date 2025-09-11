"use client";
import { useEffect } from "react";
import AdminDashboard from "@/components/admin-dashboard";
import TeacherDashboard from "@/components/teacher-dashboard";
import useSchoolStore from "@/lib/stores/useSchoolStore";
import api from "@/lib/api";
import StudentDashboard from "@/components/student-dashboard";

export default function Dashboard() {
  const user = useSchoolStore((state) => state?.user);
  const setUser = useSchoolStore((state) => state?.setUser);

  useEffect(() => {
    async function getData() {
      try {
        const response = await api.get("/auth/auth-status");
        setUser(response.data);
      } catch (error) {
        console.log(error);
      }
    }
    getData();
  }, []);

  console.log(user);

  if (user) {
    console.log(user);
    switch (user && user.role) {
      case "SUPER_ADMIN":
        return <AdminDashboard user={user} onLogout={() => {}} />;
      case "ADMIN":
        return <AdminDashboard user={user} onLogout={() => {}} />;
      case "TEACHER":
        return <TeacherDashboard />;
      case "STUDENT":
        return <StudentDashboard />;
      case "PARENT":
      //   return <ParentDashboard user={user} />;
      case "STAFF":
      //   return <StaffDashboard user={user} />;
      default:
        return <div>Unknown role</div>;
    }
  }
}
