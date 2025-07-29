"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DollarSign,
  Users,
  FileText,
  Plus,
  Edit,
  Trash2,
  LogOut,
  TrendingUp,
  CreditCard,
  Receipt,
  AlertCircle,
} from "lucide-react";
import DashboardLayout from "@/components/dashboard-layout";

interface StaffDashboardProps {
  user: any;
}

export default function StaffDashboard({ user }: StaffDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const [transactions, setTransactions] = useState([
    {
      id: 1,
      student: "Alice Johnson",
      studentId: "STU001",
      amount: 500,
      type: "Tuition Fee",
      date: "2024-01-15",
      status: "Paid",
      paymentMethod: "Bank Transfer",
      receiptNumber: "RCP001",
    },
    {
      id: 2,
      student: "Bob Smith",
      studentId: "STU002",
      amount: 300,
      type: "Books",
      date: "2024-01-14",
      status: "Pending",
      paymentMethod: "",
      receiptNumber: "",
    },
    {
      id: 3,
      student: "Charlie Brown",
      studentId: "STU003",
      amount: 75,
      type: "Lab Fee",
      date: "2024-01-13",
      status: "Paid",
      paymentMethod: "Cash",
      receiptNumber: "RCP002",
    },
    {
      id: 4,
      student: "Diana Prince",
      studentId: "STU004",
      amount: 200,
      type: "Transport",
      date: "2024-01-12",
      status: "Overdue",
      paymentMethod: "",
      receiptNumber: "",
    },
  ]);

  const [students, setStudents] = useState([
    {
      id: "STU001",
      fullName: "Alice Johnson",
      email: "alice@example.com",
      className: "Grade 10A",
      guardianName: "Mary Johnson",
      guardianPhone: "+1234567890",
      status: "Active",
      totalFees: 1200,
      paidFees: 800,
      pendingFees: 400,
    },
    {
      id: "STU002",
      fullName: "Bob Smith",
      email: "bob@example.com",
      className: "Grade 10A",
      guardianName: "John Smith",
      guardianPhone: "+1234567891",
      status: "Active",
      totalFees: 1200,
      paidFees: 900,
      pendingFees: 300,
    },
    {
      id: "STU003",
      fullName: "Charlie Brown",
      email: "charlie@example.com",
      className: "Grade 9B",
      guardianName: "Sarah Brown",
      guardianPhone: "+1234567892",
      status: "Active",
      totalFees: 1100,
      paidFees: 1100,
      pendingFees: 0,
    },
  ]);

  const [reports, setReports] = useState([
    {
      id: 1,
      title: "Monthly Revenue Report",
      type: "Financial",
      period: "January 2024",
      generatedDate: "2024-01-31",
      status: "Completed",
    },
    {
      id: 2,
      title: "Outstanding Payments",
      type: "Financial",
      period: "Current",
      generatedDate: "2024-01-28",
      status: "Completed",
    },
    {
      id: 3,
      title: "Fee Collection Summary",
      type: "Financial",
      period: "Q1 2024",
      generatedDate: "2024-01-25",
      status: "In Progress",
    },
  ]);

  const sidebarItems = [
    { id: "overview", label: "Overview", icon: DollarSign },
    { id: "transactions", label: "Transactions", icon: CreditCard },
    { id: "students", label: "Student Finances", icon: Users },
    { id: "reports", label: "Financial Reports", icon: FileText },
    { id: "payments", label: "Payment Processing", icon: Receipt },
  ];

  // Calculate statistics
  const totalRevenue = transactions
    .filter((t) => t.status === "Paid")
    .reduce((sum, t) => sum + t.amount, 0);

  const pendingAmount = transactions
    .filter((t) => t.status === "Pending")
    .reduce((sum, t) => sum + t.amount, 0);

  const overdueAmount = transactions
    .filter((t) => t.status === "Overdue")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalTransactions = transactions.length;

  const handleUpdateTransaction = (id: number, updates: any) => {
    setTransactions(
      transactions.map((transaction) =>
        transaction.id === id ? { ...transaction, ...updates } : transaction
      )
    );
  };

  const handleDeleteTransaction = (id: number) => {
    setTransactions(
      transactions.filter((transaction) => transaction.id !== id)
    );
  };

  const handleProcessPayment = (transactionId: number, paymentData: any) => {
    handleUpdateTransaction(transactionId, {
      status: "Paid",
      paymentMethod: paymentData.paymentMethod,
      receiptNumber: `RCP${String(Date.now()).slice(-3)}`,
    });
  };

  return (
    <DashboardLayout
      user={user}
      onLogout={onLogout}
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl font-bold text-blue-900">Staff Dashboard</h1>
          <Button
            onClick={onLogout}
            variant="outline"
            className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Financial Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-blue-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-600">
                        Total Revenue
                      </p>
                      <p className="text-2xl font-bold text-blue-900">
                        ${totalRevenue}
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-600">
                        Pending Payments
                      </p>
                      <p className="text-2xl font-bold text-blue-900">
                        ${pendingAmount}
                      </p>
                    </div>
                    <CreditCard className="w-8 h-8 text-yellow-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-600">
                        Overdue Amount
                      </p>
                      <p className="text-2xl font-bold text-blue-900">
                        ${overdueAmount}
                      </p>
                    </div>
                    <AlertCircle className="w-8 h-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-600">
                        Total Transactions
                      </p>
                      <p className="text-2xl font-bold text-blue-900">
                        {totalTransactions}
                      </p>
                    </div>
                    <Receipt className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Transactions */}
            <Card className="border-blue-100">
              <CardHeader>
                <CardTitle className="text-blue-900">
                  Recent Transactions
                </CardTitle>
                <CardDescription>Latest payment activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.slice(0, 5).map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell className="font-medium">
                            {transaction.student}
                          </TableCell>
                          <TableCell>${transaction.amount}</TableCell>
                          <TableCell>{transaction.type}</TableCell>
                          <TableCell>{transaction.date}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                transaction.status === "Paid"
                                  ? "default"
                                  : transaction.status === "Pending"
                                  ? "secondary"
                                  : "destructive"
                              }
                              className={
                                transaction.status === "Paid"
                                  ? "bg-blue-100 text-blue-800"
                                  : transaction.status === "Pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : ""
                              }
                            >
                              {transaction.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-blue-100">
              <CardHeader>
                <CardTitle className="text-blue-900">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <CreateTransactionDialog
                    onTransactionCreated={(newTransaction) =>
                      setTransactions([
                        ...transactions,
                        { ...newTransaction, id: Date.now() },
                      ])
                    }
                  />
                  <Button
                    variant="outline"
                    className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                  <Button
                    variant="outline"
                    className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent"
                  >
                    <Receipt className="w-4 h-4 mr-2" />
                    Process Payments
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "transactions" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-2xl font-bold text-blue-900">
                Transaction Management
              </h2>
              <CreateTransactionDialog
                onTransactionCreated={(newTransaction) =>
                  setTransactions([
                    ...transactions,
                    { ...newTransaction, id: Date.now() },
                  ])
                }
              />
            </div>

            <Card className="border-blue-100">
              <CardHeader>
                <CardTitle className="text-blue-900">
                  All Transactions
                </CardTitle>
                <CardDescription>
                  Manage all financial transactions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Student ID</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Payment Method</TableHead>
                        <TableHead>Receipt</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell className="font-medium">
                            {transaction.student}
                          </TableCell>
                          <TableCell>{transaction.studentId}</TableCell>
                          <TableCell>${transaction.amount}</TableCell>
                          <TableCell>{transaction.type}</TableCell>
                          <TableCell>{transaction.date}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                transaction.status === "Paid"
                                  ? "default"
                                  : transaction.status === "Pending"
                                  ? "secondary"
                                  : "destructive"
                              }
                              className={
                                transaction.status === "Paid"
                                  ? "bg-blue-100 text-blue-800"
                                  : transaction.status === "Pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : ""
                              }
                            >
                              {transaction.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {transaction.paymentMethod || "N/A"}
                          </TableCell>
                          <TableCell>
                            {transaction.receiptNumber || "N/A"}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              {transaction.status === "Pending" && (
                                <ProcessPaymentDialog
                                  transaction={transaction}
                                  onProcess={(paymentData) =>
                                    handleProcessPayment(
                                      transaction.id,
                                      paymentData
                                    )
                                  }
                                />
                              )}
                              <EditTransactionDialog
                                transaction={transaction}
                                onUpdate={(data) =>
                                  handleUpdateTransaction(transaction.id, data)
                                }
                              />
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  handleDeleteTransaction(transaction.id)
                                }
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "students" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-blue-900">
              Student Financial Records
            </h2>

            <Card className="border-blue-100">
              <CardHeader>
                <CardTitle className="text-blue-900">
                  Student Fee Status
                </CardTitle>
                <CardDescription>
                  Overview of student payment status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Student ID</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Total Fees</TableHead>
                        <TableHead>Paid</TableHead>
                        <TableHead>Pending</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">
                            {student.fullName}
                          </TableCell>
                          <TableCell>{student.id}</TableCell>
                          <TableCell>{student.className}</TableCell>
                          <TableCell>${student.totalFees}</TableCell>
                          <TableCell className="text-green-600">
                            ${student.paidFees}
                          </TableCell>
                          <TableCell className="text-red-600">
                            ${student.pendingFees}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                student.pendingFees === 0
                                  ? "default"
                                  : "secondary"
                              }
                              className={
                                student.pendingFees === 0
                                  ? "bg-green-100 text-green-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }
                            >
                              {student.pendingFees === 0 ? "Paid" : "Pending"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <ViewStudentFinancesDialog
                              student={student}
                              transactions={transactions}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-2xl font-bold text-blue-900">
                Financial Reports
              </h2>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Generate New Report
              </Button>
            </div>

            <Card className="border-blue-100">
              <CardHeader>
                <CardTitle className="text-blue-900">
                  Available Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Report Title</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Period</TableHead>
                        <TableHead>Generated Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {reports.map((report) => (
                        <TableRow key={report.id}>
                          <TableCell className="font-medium">
                            {report.title}
                          </TableCell>
                          <TableCell>{report.type}</TableCell>
                          <TableCell>{report.period}</TableCell>
                          <TableCell>{report.generatedDate}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                report.status === "Completed"
                                  ? "default"
                                  : "secondary"
                              }
                              className={
                                report.status === "Completed"
                                  ? "bg-blue-100 text-blue-800"
                                  : ""
                              }
                            >
                              {report.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                Download
                              </Button>
                              <Button size="sm" variant="outline">
                                View
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "payments" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-blue-900">
              Payment Processing
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-blue-100">
                <CardHeader>
                  <CardTitle className="text-blue-900">
                    Pending Payments
                  </CardTitle>
                  <CardDescription>
                    Payments awaiting processing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {transactions
                      .filter((t) => t.status === "Pending")
                      .map((transaction) => (
                        <div
                          key={transaction.id}
                          className="flex justify-between items-center p-3 bg-yellow-50 rounded"
                        >
                          <div>
                            <p className="font-medium">{transaction.student}</p>
                            <p className="text-sm text-gray-600">
                              {transaction.type} - ${transaction.amount}
                            </p>
                          </div>
                          <ProcessPaymentDialog
                            transaction={transaction}
                            onProcess={(paymentData) =>
                              handleProcessPayment(transaction.id, paymentData)
                            }
                          />
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-100">
                <CardHeader>
                  <CardTitle className="text-blue-900">
                    Overdue Payments
                  </CardTitle>
                  <CardDescription>Payments past due date</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {transactions
                      .filter((t) => t.status === "Overdue")
                      .map((transaction) => (
                        <div
                          key={transaction.id}
                          className="flex justify-between items-center p-3 bg-red-50 rounded"
                        >
                          <div>
                            <p className="font-medium">{transaction.student}</p>
                            <p className="text-sm text-gray-600">
                              {transaction.type} - ${transaction.amount}
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              Send Reminder
                            </Button>
                            <ProcessPaymentDialog
                              transaction={transaction}
                              onProcess={(paymentData) =>
                                handleProcessPayment(
                                  transaction.id,
                                  paymentData
                                )
                              }
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

// Dialog Components
function CreateTransactionDialog({
  onTransactionCreated,
}: {
  onTransactionCreated: (transaction: any) => void;
}) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    student: "",
    studentId: "",
    amount: "",
    type: "",
    date: new Date().toISOString().split("T")[0],
    status: "Pending",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onTransactionCreated({
      ...formData,
      amount: Number.parseFloat(formData.amount),
    });
    setFormData({
      student: "",
      studentId: "",
      amount: "",
      type: "",
      date: new Date().toISOString().split("T")[0],
      status: "Pending",
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Transaction
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">
            Create New Transaction
          </DialogTitle>
          <DialogDescription>Add a new financial transaction</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="student" className="text-blue-700">
              Student Name
            </Label>
            <Input
              id="student"
              placeholder="Enter student name"
              value={formData.student}
              onChange={(e) =>
                setFormData({ ...formData, student: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="studentId" className="text-blue-700">
              Student ID
            </Label>
            <Input
              id="studentId"
              placeholder="Enter student ID"
              value={formData.studentId}
              onChange={(e) =>
                setFormData({ ...formData, studentId: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount" className="text-blue-700">
              Amount
            </Label>
            <Input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type" className="text-blue-700">
              Transaction Type
            </Label>
            <Select
              value={formData.type}
              onValueChange={(value) =>
                setFormData({ ...formData, type: value })
              }
            >
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Tuition Fee">Tuition Fee</SelectItem>
                <SelectItem value="Books">Books</SelectItem>
                <SelectItem value="Lab Fee">Lab Fee</SelectItem>
                <SelectItem value="Transport">Transport</SelectItem>
                <SelectItem value="Sports">Sports</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="text-blue-700">
              Date
            </Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Create Transaction
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function EditTransactionDialog({
  transaction,
  onUpdate,
}: {
  transaction: any;
  onUpdate: (data: any) => void;
}) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    student: transaction.student,
    amount: transaction.amount.toString(),
    type: transaction.type,
    status: transaction.status,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      ...formData,
      amount: Number.parseFloat(formData.amount),
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Edit className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">Edit Transaction</DialogTitle>
          <DialogDescription>Update transaction information</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="student" className="text-blue-700">
              Student Name
            </Label>
            <Input
              id="student"
              value={formData.student}
              onChange={(e) =>
                setFormData({ ...formData, student: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount" className="text-blue-700">
              Amount
            </Label>
            <Input
              id="amount"
              type="number"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type" className="text-blue-700">
              Transaction Type
            </Label>
            <Select
              value={formData.type}
              onValueChange={(value) =>
                setFormData({ ...formData, type: value })
              }
            >
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Tuition Fee">Tuition Fee</SelectItem>
                <SelectItem value="Books">Books</SelectItem>
                <SelectItem value="Lab Fee">Lab Fee</SelectItem>
                <SelectItem value="Transport">Transport</SelectItem>
                <SelectItem value="Sports">Sports</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" className="text-blue-700">
              Status
            </Label>
            <Select
              value={formData.status}
              onValueChange={(value) =>
                setFormData({ ...formData, status: value })
              }
            >
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Update Transaction
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ProcessPaymentDialog({
  transaction,
  onProcess,
}: {
  transaction: any;
  onProcess: (data: any) => void;
}) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    paymentMethod: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProcess(formData);
    setFormData({ paymentMethod: "", notes: "" });
    setOpen(false);
    alert("Payment processed successfully!");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          Process Payment
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-blue-900">Process Payment</DialogTitle>
          <DialogDescription>
            Processing payment for {transaction.student} - ${transaction.amount}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label className="text-blue-700">Transaction Details</Label>
            <div className="p-3 bg-gray-50 rounded">
              <p className="font-medium">{transaction.student}</p>
              <p className="text-sm text-gray-600">
                {transaction.type} - ${transaction.amount}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="paymentMethod" className="text-blue-700">
              Payment Method
            </Label>
            <Select
              value={formData.paymentMethod}
              onValueChange={(value) =>
                setFormData({ ...formData, paymentMethod: value })
              }
            >
              <SelectTrigger className="border-blue-200 focus:border-blue-500">
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Cash">Cash</SelectItem>
                <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                <SelectItem value="Credit Card">Credit Card</SelectItem>
                <SelectItem value="Debit Card">Debit Card</SelectItem>
                <SelectItem value="Check">Check</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-blue-700">
              Notes (Optional)
            </Label>
            <Input
              id="notes"
              placeholder="Additional notes"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              className="border-blue-200 focus:border-blue-500"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white"
          >
            Confirm Payment
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ViewStudentFinancesDialog({
  student,
  transactions,
}: {
  student: any;
  transactions: any[];
}) {
  const [open, setOpen] = useState(false);
  const studentTransactions = transactions.filter(
    (t) => t.student === student.fullName
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent"
        >
          View Details
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-blue-900">
            Financial Details - {student.fullName}
          </DialogTitle>
          <DialogDescription>
            Complete financial overview for this student
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded">
              <p className="text-sm font-medium text-blue-700">Total Fees</p>
              <p className="text-2xl font-bold text-blue-900">
                ${student.totalFees}
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded">
              <p className="text-sm font-medium text-green-700">Paid Amount</p>
              <p className="text-2xl font-bold text-green-900">
                ${student.paidFees}
              </p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded">
              <p className="text-sm font-medium text-red-700">Pending Amount</p>
              <p className="text-2xl font-bold text-red-900">
                ${student.pendingFees}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              Transaction History
            </h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payment Method</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell>{transaction.type}</TableCell>
                      <TableCell>${transaction.amount}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            transaction.status === "Paid"
                              ? "default"
                              : transaction.status === "Pending"
                              ? "secondary"
                              : "destructive"
                          }
                          className={
                            transaction.status === "Paid"
                              ? "bg-blue-100 text-blue-800"
                              : transaction.status === "Pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : ""
                          }
                        >
                          {transaction.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {transaction.paymentMethod || "N/A"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
