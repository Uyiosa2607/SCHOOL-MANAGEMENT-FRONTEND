"use client";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Eye, Users } from "lucide-react";
import { Label } from "recharts";
import { Badge } from "./ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "./ui/card";
import api from "@/utils/api";
import ViewStudentDetailDialog from "./view-student-details-dialog";

interface Ward {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  status?: string;
}

interface GuardianDetails {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  status?: string;
  wards: Ward[];
}

export default function ViewParentDialog({
  id,
  students,
}: {
  id: string;
  students: any[];
}) {
  const [open, setOpen] = useState(false);
  const [guardian, setGuardian] = useState<GuardianDetails | null>(null);

  async function getGuardian() {
    try {
      const response = await api.get(`/users/get-guardian?guardianId=${id}`);
      console.log(response);
      if (response.status === 200) return setGuardian(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getGuardian();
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
            <Users className="w-5 h-5" />
            Parent Details - {guardian?.fullName}
          </DialogTitle>
          <DialogDescription>
            Parent information and ward details
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Parent Information */}
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="text-lg text-blue-900">
                Parent Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="font-medium text-blue-700">Email:</Label>
                  <p className="text-sm text-gray-600">{guardian?.email}</p>
                </div>
                <div>
                  <Label className="font-medium text-blue-700">Phone:</Label>
                  <p className="text-sm text-gray-600">{guardian?.phone}</p>
                </div>
                <div>
                  <Label className="font-medium text-blue-700">Status:</Label>
                  <Badge
                    variant={
                      guardian?.status === "Active" ? "default" : "secondary"
                    }
                    className="bg-blue-100 text-blue-800"
                  >
                    {guardian?.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ward Details */}
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="text-lg text-blue-900">
                Ward Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {guardian?.wards.map((student) => (
                  <Card key={student.id} className="border-blue-50">
                    <CardHeader>
                      <CardTitle className="text-base text-blue-800">
                        {student.fullName}
                      </CardTitle>
                      {/* <CardDescription>{student.className}</CardDescription> */}
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <Label className="font-medium text-blue-700">
                            Recent Scores:
                          </Label>
                          <div className="mt-2 space-y-2">
                            {/* {student.scores.map((score: any, index: number) => (
                              <div
                                key={index}
                                className="flex justify-between items-center p-2 bg-blue-50 rounded"
                              >
                                <span className="text-sm font-medium">
                                  {score.subject}
                                </span>
                                <Badge
                                  variant="outline"
                                  className="bg-white text-blue-700"
                                >
                                  {score.score}/{score.maxScore} (
                                  {Math.round(
                                    (score.score / score.maxScore) * 100
                                  )}
                                  %)
                                </Badge>
                              </div>
                            ))} */}
                          </div>
                        </div>

                        <div>
                          <Label className="font-medium text-blue-700">
                            Assignments:
                          </Label>
                          <div className="mt-2 space-y-2">
                            {/* {student.assignments.map((assignment: any) => (
                              <div
                                key={assignment.id}
                                className="flex justify-between items-center p-2 bg-blue-50 rounded"
                              >
                                <div>
                                  <span className="text-sm font-medium">
                                    {assignment.title}
                                  </span>
                                  <p className="text-xs text-gray-600">
                                    {assignment.subject}
                                  </p>
                                </div>
                                <div className="text-right">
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
                                  {assignment.score && (
                                    <p className="text-xs text-blue-600 mt-1">
                                      {assignment.score}/100
                                    </p>
                                  )}
                                </div>
                              </div>
                            ))} */}
                          </div>
                        </div>

                        <div className="pt-2">
                          {/* <ViewStudentDetailDialog student={student} /> */}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
