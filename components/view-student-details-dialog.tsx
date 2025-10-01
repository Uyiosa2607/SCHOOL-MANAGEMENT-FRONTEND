"use client";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Eye, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import useSchoolStore, { Student } from "@/lib/stores/useSchoolStore";
import api from "@/lib/api";

export default function ViewStudentDetailDialog({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [student, setStudent] = useState<Student | null>(null);
  const school = useSchoolStore((state) => state.school);

  async function getStudentDetails() {
    try {
      const res = await api.get(`/users/get-student?studentId=${id}`);
      console.log(res);
      if (res.status === 200) return setStudent(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getStudentDetails();
  }, [open]);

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
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-blue-900 flex items-center gap-2">
            <GraduationCap className="w-5 h-5" />
            Student Details - {student?.fullName}
          </DialogTitle>
          <DialogDescription>
            Complete academic and personal information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Personal Information */}
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="text-lg text-blue-900">
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="font-medium text-blue-700">Email:</Label>
                  <p className="text-sm text-gray-600">{student?.email}</p>
                </div>
                <div>
                  <Label className="font-medium text-blue-700">
                    Birth Date:
                  </Label>
                  <p className="text-sm text-gray-600">{student?.birthDate}</p>
                </div>
                <div>
                  <Label className="font-medium text-blue-700">
                    Classroom:
                  </Label>
                  <p className="text-sm text-gray-600">{student?.className}</p>
                </div>
                <div>
                  <Label className="font-medium text-blue-700">Status:</Label>
                  <Badge
                    variant={
                      student?.status === "Active" ? "default" : "secondary"
                    }
                    className="bg-blue-100 text-blue-800"
                  >
                    {student?.status}
                  </Badge>
                </div>
              </div>
              <div className="mt-4">
                <Label className="font-medium text-blue-700">
                  Guardian Information:
                </Label>
                <div className="mt-2 space-y-1">
                  <p className="text-sm text-gray-600">
                    Name: {student?.guardianName}
                  </p>
                  <p className="text-sm text-gray-600">
                    Email: {student?.guardianEmail}
                  </p>
                  <p className="text-sm text-gray-600">
                    Phone: {student?.guardianPhone}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Academic Scores */}
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="text-lg text-blue-900">
                Academic Scores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Teacher</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {student?.scores?.map((score: any, index: number) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {
                            school?.subjects.find(
                              (subject) => subject.id === score.subjectId
                            )?.name
                          }
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span>
                              {score.score}/{score.maxScore}
                            </span>
                            <Badge
                              variant="outline"
                              className="bg-blue-50 text-blue-700"
                            >
                              {Math.round((score.score / score.maxScore) * 100)}
                              %
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>{score.teacher}</TableCell>
                        <TableCell>{score.date}</TableCell>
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
                Assignments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Score</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {/* {student.assignments.map((assignment: any) => (
                      <TableRow key={assignment.id}>
                        <TableCell className="font-medium">
                          {assignment.title}
                        </TableCell>
                        <TableCell>{assignment.subject}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              assignment.status === "Submitted"
                                ? "default"
                                : "secondary"
                            }
                            className={
                              assignment.status === "Submitted"
                                ? "bg-blue-100 text-blue-800"
                                : ""
                            }
                          >
                            {assignment.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{assignment.dueDate}</TableCell>
                        <TableCell>
                          {assignment.score ? (
                            <Badge
                              variant="outline"
                              className="bg-blue-50 text-blue-700"
                            >
                              {assignment.score}/100
                            </Badge>
                          ) : (
                            <span className="text-gray-400">Not graded</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))} */}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Attendance */}
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="text-lg text-blue-900">
                Recent Attendance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {/* {student.attendance.map((record: any, index: number) => (
                      <TableRow key={index}>
                        <TableCell>{record.date}</TableCell>
                        <TableCell>{record.subject}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              record.status === "PRESENT"
                                ? "default"
                                : record.status === "LATE"
                                ? "secondary"
                                : "destructive"
                            }
                            className={
                              record.status === "PRESENT"
                                ? "bg-blue-100 text-blue-800"
                                : ""
                            }
                          >
                            {record.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))} */}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
