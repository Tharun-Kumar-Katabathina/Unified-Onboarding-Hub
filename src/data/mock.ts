export const studentProfile = {
  name: "Avery Patel",
  studentId: "UOH-240198",
  program: "BSc Computer Science",
  term: "Fall 2026",
  campus: "North Campus",
  email: "avery.patel@university.edu",
  phone: "+1 (555) 012-4459",
  advisor: "Dr. Nia Moreno",
  status: "In Progress",
};

export const onboardingProgress = {
  completed: 8,
  total: 12,
  percent: 67,
};

export const checklist = [
  {
    id: "task-1",
    title: "Accept admission offer",
    due: "Feb 12",
    status: "Complete",
  },
  {
    id: "task-2",
    title: "Upload official transcript",
    due: "Feb 18",
    status: "In Review",
  },
  {
    id: "task-3",
    title: "Pay enrollment deposit",
    due: "Feb 20",
    status: "Pending",
  },
  {
    id: "task-4",
    title: "Complete housing preference form",
    due: "Feb 24",
    status: "Pending",
  },
  {
    id: "task-5",
    title: "Schedule advising appointment",
    due: "Feb 28",
    status: "Confirmed",
  },
];

export const documents = [
  {
    id: "doc-1",
    name: "Government ID",
    status: "Verified",
    updated: "Feb 3",
  },
  {
    id: "doc-2",
    name: "Official Transcript",
    status: "In Review",
    updated: "Feb 5",
  },
  {
    id: "doc-3",
    name: "Financial Aid Form",
    status: "Missing",
    updated: "Feb 7",
  },
  {
    id: "doc-4",
    name: "Immunization Record",
    status: "Required",
    updated: "Feb 7",
  },
];

export const appointments = [
  {
    id: "appt-1",
    title: "Academic advising",
    date: "Feb 26",
    time: "10:30 AM",
    location: "Virtual - Teams",
    status: "Confirmed",
  },
  {
    id: "appt-2",
    title: "Housing walkthrough",
    date: "Mar 2",
    time: "1:00 PM",
    location: "Residence Hall 3",
    status: "Pending",
  },
];

export const availableSlots = [
  { id: "slot-1", date: "Feb 21", time: "9:00 AM" },
  { id: "slot-2", date: "Feb 21", time: "1:30 PM" },
  { id: "slot-3", date: "Feb 22", time: "11:00 AM" },
];

export const notifications = [
  {
    id: "note-1",
    title: "Transcript received",
    message: "We received your transcript. Review in progress.",
    date: "Feb 5",
    tone: "info",
  },
  {
    id: "note-2",
    title: "Deposit due reminder",
    message: "Your enrollment deposit is due Feb 20.",
    date: "Feb 7",
    tone: "warning",
  },
  {
    id: "note-3",
    title: "Orientation schedule available",
    message: "Register for your preferred orientation session.",
    date: "Feb 6",
    tone: "success",
  },
];
