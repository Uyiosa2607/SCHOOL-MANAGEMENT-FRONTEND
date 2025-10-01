import { create } from "zustand";
import api from "../api";

// Define data interfaces
export interface Parent {
  id: string;
  name: string;
  schoolId: string;
  fullName: string;
  phone: string;
  email: string;
  status: string;
  wards: string[];
}

export interface Submission {
  id: string;
  contentUrl: string;
  assignmentId: string;
  studentId: string;
}

export interface Teacher {
  id: string;
  name: string;
  schoolId: string;
  fullName: string;
  phone: string;
  email: string;
  status: string;
}

export interface Assignment {
  id: string;
  title: string;
  classId: string;
  description: string;
  submissions?: Submission[];
  status?: string;
}

export interface Classroom {
  id: string;
  name: string;
  schoolId: string;
  capacity: string;
  students: Student[];
  teacherId?: string;
  assignments: Assignment[];
  schedules: Schedule[];
  announcement: Announcement[];
}

export interface Subject {
  id: string;
  name: string;
  schoolId: string;
  teacherId: string;
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  details: string;
  priority: string;
  targetAudience: string;
  createdAt: string;
  classId: string;
}

export interface School {
  id: string;
  name: string;
  parents: Parent[];
  classrooms: Classroom[]; //remember to change this on the backend
  subjects: Subject[];
  teachers: Teacher[];
  students: Student[];
  transactions: Transaction[];
  schedules: Schedule[];
  announcement: Announcement[];
}

export interface Transaction {
  id: string;
  amount: number;
  studentId: string;
  date: string;
  type: string;
  status: string;
}

interface Score {
  id: string;
  score: number;
  studentId: string;
  subjectId: string;
  type: string;
  maxScore: number;
}

export interface Attendance {
  id: string;
  studentId: string;
  subject?: string;
  status?: string;
  time?: string;
  date?: string;
}

export interface Student {
  id: string;
  fullName: string;
  classId: string;
  guardianPhone: string;
  guardianEmail: string;
  className?: string;
  schoolId: string;
  email: string;
  birthDate: string;
  guardianName: string;
  status: string;
  attendance?: Attendance[];
  scores?: Score[];
  remarks?: string[];
  transactions: Transaction[];
}

export interface User {
  id: string;
  fullName: string;
  role: "ADMIN" | "TEACHER" | "PARENT" | "STUDENT" | "SUPER_ADMIN" | "STAFF";
  schoolId?: string;
  classId?: string;
  teacher?: Teacher;
  student?: Student;
}

export interface Schedule {
  id: string;
  type: string;
  date: string;
  description: string;
  title: string;
  duration: string;
  classId: string;
  subject: string;
}

interface SchoolState {
  user: User | null;
  school: School | null;
  classrooms: Classroom[];
  students: Student[];
  parents: Parent[];
  student: Student | null;
  classroom: Classroom | null;
  subjects: Subject[];

  schedules: Schedule[];
  teachers: Teacher[];
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  fetchSchool: (user: User) => Promise<void>;
  getStudent: (user: User) => Promise<void>;
  fetchClasses: (user: User, schoolId?: string) => Promise<void>;
  fetchStudents: (user: User, classId?: string) => Promise<void>;
  fetchSubjects: () => Promise<void>;
  setUser: (user: User) => void;
  reset: () => void;
}

const useSchoolStore = create<SchoolState>((set) => ({
  school: null,
  classrooms: [],
  students: [],
  student: null,
  parents: [],
  loading: false,
  error: null,
  user: null,
  teachers: [],
  classroom: null,
  transactions: [],
  subjects: [],
  schedules: [],

  setUser: (user: User) => {
    set({ user });
  },

  fetchSchool: async (user: User) => {
    if (user.role !== "ADMIN") {
      set({ error: "Unauthorized access to schools", loading: false });
      return;
    }
    set({ loading: true, error: null });
    try {
      const response = await api.get<School>(
        `/schools/get-school?schoolId=${user?.schoolId}`
      );
      const school = response.data || null;
      set({
        school,
        loading: false,
        error: null,
      });

      console.log(response);

      console.log(school);
    } catch (err) {
      set({ error: "Failed to fetch schools", loading: false });
    }
  },

  fetchClasses: async (user: User) => {
    set({ loading: true, error: null });
    try {
      switch (user.role) {
        case "TEACHER":
          let res = await api.get<Classroom[]>(
            `/class/get-classroom?classId=${user?.student?.classId}`
          );
          console.log("classroom records:", res.data);
          set({
            classrooms: res.data,
            loading: false,
          });
          break;
        case "STUDENT":
          let response = await api.get<Classroom>(
            `/class/get-classroom?classId=${user?.student?.classId}`
          );
          console.log("classroom records:", response.data);
          set({
            classroom: response.data,
            loading: false,
          });
      }
    } catch (err) {
      set({ error: "Failed to fetch classes", loading: false });
    }
  },

  fetchSubjects: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.get<Subject[]>("/subjects/get-subjects");
      console.log("classroom records:", response);
      set({
        subjects: response.data,
        loading: false,
      });
    } catch (err) {
      set({ error: "Failed to fetch classes", loading: false });
    }
  },

  getStudent: async (user: User) => {
    try {
      const response = await api.get<Student>(
        `/users/get-student?studentId=${user?.student?.id}`
      );
      console.log("student-info:", response.data);
      set({
        student: response.data,
      });
    } catch (error) {
      console.log(error);
    }
  },

  fetchStudents: async (user: User, classId?: string) => {
    if (user.role === "STUDENT") {
      set({ error: "Unauthorized access to students", loading: false });
      return;
    }
    set({ loading: true, error: null });
    try {
      let endpoint = "/students";
      if (user.role === "TEACHER") {
        endpoint = `/students?teacherId=${user.id}`;
      } else if (user.role === "PARENT") {
        endpoint = `/students?parentId=${user.id}`;
      } else if (user.role === "ADMIN" && classId) {
        endpoint = `/students?classId=${classId}`;
      }
      const response = await api.get<Student[]>(endpoint);
      set({ students: response.data, loading: false });
    } catch (err) {
      set({ error: "Failed to fetch students", loading: false });
    }
  },

  reset: () => {
    set({
      school: null,
      student: null,
      classrooms: [],
      students: [],
      transactions: [],
      loading: false,
      error: null,
      user: null,
    });
  },
}));

export default useSchoolStore;
