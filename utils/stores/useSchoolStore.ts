import { create } from "zustand";
import api from "../api";

// Define data interfaces
interface School {
  id: string;
  name: string;
}

interface Class {
  id: string;
  name: string;
  schoolId: string;
  teacherId?: string;
}

interface Student {
  id: string;
  name: string;
  classId: string;
}

interface Child {
  id: string;
  name: string;
  classId: string;
  parentId: string;
}

interface User {
  id: string;
  role: "ADMIN" | "TEACHER" | "PARENT" | "STUDENT" | "SUPER_ADMIN" | "STAFF";
  schoolId?: string;
  classId?: string;
}

interface SchoolState {
  user: User | [];
  schools: School[];
  classes: Class[];
  students: Student[];
  children: Child[];
  loading: boolean;
  error: string | null;
  fetchSchools: (user: User) => Promise<void>;
  fetchClasses: (user: User, schoolId?: string) => Promise<void>;
  fetchStudents: (user: User, classId?: string) => Promise<void>;
  fetchChildren: (user: User) => Promise<void>;
  setUser: (user: User) => void;
  reset: () => void;
}

const useSchoolStore = create<SchoolState>((set) => ({
  schools: [],
  classes: [],
  students: [],
  children: [],
  loading: false,
  error: null,
  user: [],

  setUser: (user: User) => {
    set({ user });
  },

  fetchSchools: async (user: User) => {
    if (user.role !== "ADMIN") {
      set({ error: "Unauthorized access to schools", loading: false });
      return;
    }
    set({ loading: true, error: null });
    try {
      const response = await api.get<School[]>("/schools");
      set({ schools: response.data, loading: false });
      console.log(response);
    } catch (err) {
      set({ error: "Failed to fetch schools", loading: false });
    }
  },

  fetchClasses: async (user: User) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get(`/get-classroom?classId=${user?.classId}`);
      console.log(response);
      set({ classes: response.data, loading: false });
    } catch (err) {
      set({ error: "Failed to fetch classes", loading: false });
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

  fetchChildren: async (user: User) => {
    if (user.role !== "PARENT") {
      set({ error: "Unauthorized access to children", loading: false });
      return;
    }
    set({ loading: true, error: null });
    try {
      const response = await api.get<Child[]>(`/children?parentId=${user.id}`);
      set({ children: response.data, loading: false });
    } catch (err) {
      set({ error: "Failed to fetch children", loading: false });
    }
  },

  reset: () => {
    set({
      schools: [],
      classes: [],
      students: [],
      children: [],
      loading: false,
      error: null,
      user: [],
    });
  },
}));

export default useSchoolStore;
