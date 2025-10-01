"use client";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogHeader,
} from "./ui/dialog";
import {
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Select,
} from "./ui/select";
import { Plus, Edit, BookOpen, Eye } from "lucide-react";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { FormEvent, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import api from "@/lib/api";
import useSchoolStore, {
  Classroom,
  Student,
} from "@/lib/stores/useSchoolStore";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Table,
} from "./ui/table";
import ViewStudentDetailDialog from "./view-student-details-dialog";

export function CreateClassroomDialog() {
  const [open, setOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  async function handleCreteClassroom(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const capacity = formData.get("capacity");
    const teacher = formData.get("teacher");
    const classDetails = {
      name,
      capacity,
      teacher,
    };
    try {
      setLoading(true);
      const response = await api.post("/class/add-classroom", classDetails);
      console.log("response:", response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Classroom
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">
            Create New Classroom
          </DialogTitle>
          <DialogDescription>
            Add a new classroom to the system
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleCreteClassroom} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-blue-700">
              Classroom Name
            </Label>
            <Input
              id="name"
              placeholder="Enter classroom name (e.g., Grade 10A)"
              name="name"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="teacher" className="text-blue-700">
              Assign Teacher
            </Label>
            <Select>
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue placeholder="Select teacher" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="teacher-1">Jane Teacher</SelectItem>
                <SelectItem value="teacher-2">John Educator</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="capacity" className="text-blue-700">
              Capacity
            </Label>
            <Input
              id="capacity"
              type="number"
              placeholder="Enter classroom capacity"
              name="capacity"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <Button
            disabled={loading}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Create Classroom
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function EditClassroomDialog({ classroom }: { classroom: Classroom }) {
  const [open, setOpen] = useState(false);
  const teachers = useSchoolStore((state) => state.school?.teachers);
  const [teacherId, setTeacherId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const capacity = formData.get("capacity");
    const classDetails = {
      name,
      capacity,
      teacherId,
      classId: classroom.id,
    };
    const response = await api.patch("/class/update-class", classDetails);
    console.log("response:", response.data);
    try {
      setLoading(true);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent"
        >
          <Edit className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">Edit Classroom</DialogTitle>
          <DialogDescription>Update classroom information</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-blue-700">
              Classroom Name
            </Label>
            <Input
              id="name"
              name="name"
              defaultValue={classroom?.name}
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="teacher" className="text-blue-700">
              Assign Teacher
            </Label>
            <Select
              defaultValue={classroom.id}
              onValueChange={(value) => setTeacherId(value)}
            >
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {teachers?.map((teacher) => (
                  <SelectItem key={teacher.id} value={teacher.id}>
                    {teacher.fullName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="capacity" className="text-blue-700">
              Capacity
            </Label>
            <Input
              id="capacity"
              type="number"
              defaultValue={classroom.capacity}
              name="capacity"
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Update Classroom
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function ViewClassroomDetailDialog({
  classroom,
  students,
}: {
  classroom: any;
  students: Student[] | undefined;
}) {
  const [open, setOpen] = useState(false);
  const school = useSchoolStore((state) => state.school);

  // const classroomStudents = students.filter((student) =>
  //   newSchool?.classes?.students.includes(student.id)
  // );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent"
        >
          <Eye className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-blue-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Classroom Details - {classroom.name}
          </DialogTitle>
          <DialogDescription>
            Complete classroom information with students, schedule, and
            assignments
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Classroom Info */}
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="text-lg text-blue-900">
                Classroom Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="font-medium text-blue-700">Teacher:</Label>
                  <p className="text-sm text-gray-600">
                    {school?.teachers.find(
                      (teacher) => teacher.id === classroom.teacherId
                    )?.fullName || "--no assigned teacher--"}
                  </p>
                </div>
                <div>
                  <Label className="font-medium text-blue-700">Students:</Label>
                  <p className="text-sm text-gray-600">
                    {
                      students?.filter(
                        (students) => students.classId === classroom.id
                      ).length
                    }
                    /{classroom.capacity}
                  </p>
                </div>
                <div>
                  <Label className="font-medium text-blue-700">Capacity:</Label>
                  <Badge
                    variant={
                      classroom.students >= classroom.capacity
                        ? "destructive"
                        : "default"
                    }
                    className="bg-blue-100 text-blue-800"
                  >
                    {classroom.capacity}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Students in Classroom */}
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="text-lg text-blue-900">
                Students in Classroom
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students
                      ?.filter((student) => student.classId === classroom.id)
                      ?.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">
                            {student.fullName}
                          </TableCell>

                          {/* <TableCell>
                          <Badge
                            variant={
                              student.status === "Active"
                                ? "default"
                                : "secondary"
                            }
                            className="bg-blue-100 text-blue-800"
                          >
                            {student.status}
                          </Badge>
                        </TableCell> */}
                          <TableCell>
                            <ViewStudentDetailDialog id={student.id} />
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Schedule */}
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="text-lg text-blue-900">
                Class Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Day</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Room</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {classroom?.schedule?.map((item: any, index: number) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {item.day}
                        </TableCell>
                        <TableCell>{item.time}</TableCell>
                        <TableCell>{item.subject}</TableCell>
                        <TableCell>{item.room}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Assignments */}
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="text-lg text-blue-900">
                Classroom Assignments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Created By</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {classroom?.assignments?.map((assignment: any) => (
                      <TableRow key={assignment.id}>
                        <TableCell className="font-medium">
                          {assignment.title}
                        </TableCell>
                        <TableCell>{assignment.subject}</TableCell>
                        <TableCell>{assignment.dueDate}</TableCell>
                        <TableCell>{assignment.createdBy}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {classroom.assignments.length === 0 && (
                <p className="text-center text-gray-500 py-4">
                  No assignments yet
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
