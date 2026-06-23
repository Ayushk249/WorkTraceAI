export const stats = [
  { title: "Total Recordings", value: "6" },
  { title: "Needs Review", value: "3" },
  { title: "Approved SOPs", value: "1" },
  { title: "Generating", value: "1" },
];

export const recordings = [
  {
    id: 1,
    sopId: 1,
    workflowName: "Employee Onboarding",
    source: "HR System",
    date: "2026-06-22",
    duration: "12 min",
    events: 24,
    screenshots: 10,
    recordingStatus: "Completed",
    sopStatus: "Needs Review",
  },
  {
    id: 2,
    sopId: 2,
    workflowName: "Expense Approval",
    source: "Finance Portal",
    date: "2026-06-21",
    duration: "18 min",
    events: 32,
    screenshots: 15,
    recordingStatus: "Completed",
    sopStatus: "Approved",
  },
  {
    id: 3,
    sopId: 3,
    workflowName: "Leave Request",
    source: "HR Self-service",
    date: "2026-06-20",
    duration: "9 min",
    events: 16,
    screenshots: 7,
    recordingStatus: "Completed",
    sopStatus: "Needs Review",
  },
  {
    id: 4,
    sopId: null,
    workflowName: "New Supplier Setup",
    source: "Multiple Apps",
    date: "2026-06-18",
    duration: "24 min",
    events: 41,
    screenshots: 18,
    recordingStatus: "Completed",
    sopStatus: "Generating",
  },
  {
    id: 5,
    sopId: null,
    workflowName: "Vendor Account Update",
    source: "Multiple Apps",
    date: "2026-06-17",
    duration: "15 min",
    events: 27,
    screenshots: 9,
    recordingStatus: "Completed",
    sopStatus: "Failed",
  },
  {
    id: 6,
    sopId: 4,
    workflowName: "Support Ticket Handling",
    source: "Support Desk",
    date: "2026-06-16",
    duration: "20 min",
    events: 36,
    screenshots: 12,
    recordingStatus: "Completed",
    sopStatus: "Needs Review",
  },
];

export const generatedSops = [
  {
    id: 1,
    recordingId: 1,
    title: "Employee Onboarding SOP",
    sourceRecording: "Employee Onboarding",
    status: "Needs Review",
    stepsCount: 3,
    screenshotsCount: 3,
    updatedAt: "2026-06-22",
    reviewerNotes: "",
    steps: [
      {
        step: 1,
        originalTitle: "Open the company portal",
        originalDescription:
          "Navigate to the employee onboarding portal from the browser or internal tools menu.",
        title: "Open the company portal",
        description:
          "Navigate to the employee onboarding portal from the browser or internal tools menu.",
        timestamp: "00:00:12",
        screenshot: "Screenshot 1",
        screenshotIssue: false,
      },
      {
        step: 2,
        originalTitle: "Click Login",
        originalDescription:
          "Select the login button and enter employee credentials.",
        title: "Click Login",
        description:
          "Select the login button and enter employee credentials.",
        timestamp: "00:00:25",
        screenshot: "Screenshot 2",
        screenshotIssue: false,
      },
      {
        step: 3,
        originalTitle: "Complete the onboarding form",
        originalDescription:
          "Fill in the required employee details and submit the onboarding form.",
        title: "Complete the onboarding form",
        description:
          "Fill in the required employee details and submit the onboarding form.",
        timestamp: "00:01:10",
        screenshot: "Screenshot 3",
        screenshotIssue: false,
      },
    ],
  },
  {
    id: 2,
    recordingId: 2,
    title: "Expense Approval SOP",
    sourceRecording: "Expense Approval",
    status: "Approved",
    stepsCount: 4,
    screenshotsCount: 4,
    updatedAt: "2026-06-21",
    reviewerNotes: "Reviewed and approved for onboarding use.",
    steps: [
      {
        step: 1,
        originalTitle: "Open the finance portal",
        originalDescription:
          "Navigate to the finance dashboard and select the expense approval module.",
        title: "Open the finance portal",
        description:
          "Navigate to the finance dashboard and select the expense approval module.",
        timestamp: "00:00:08",
        screenshot: "Screenshot 1",
        screenshotIssue: false,
      },
      {
        step: 2,
        originalTitle: "Select pending expense request",
        originalDescription:
          "Choose the expense request that requires manager approval.",
        title: "Select pending expense request",
        description:
          "Choose the expense request that requires manager approval.",
        timestamp: "00:00:32",
        screenshot: "Screenshot 2",
        screenshotIssue: false,
      },
      {
        step: 3,
        originalTitle: "Review submitted details",
        originalDescription:
          "Check the amount, receipt, category, and employee notes.",
        title: "Review submitted details",
        description:
          "Check the amount, receipt, category, and employee notes.",
        timestamp: "00:01:05",
        screenshot: "Screenshot 3",
        screenshotIssue: false,
      },
      {
        step: 4,
        originalTitle: "Approve expense request",
        originalDescription:
          "Approve the request and confirm that the status has been updated.",
        title: "Approve expense request",
        description:
          "Approve the request and confirm that the status has been updated.",
        timestamp: "00:01:45",
        screenshot: "Screenshot 4",
        screenshotIssue: false,
      },
    ],
  },
  {
    id: 3,
    recordingId: 3,
    title: "Leave Request SOP",
    sourceRecording: "Leave Request",
    status: "Needs Review",
    stepsCount: 3,
    screenshotsCount: 3,
    updatedAt: "2026-06-20",
    reviewerNotes: "",
    steps: [
      {
        step: 1,
        originalTitle: "Open HR self-service",
        originalDescription:
          "Go to the HR self-service portal from the company intranet.",
        title: "Open HR self-service",
        description:
          "Go to the HR self-service portal from the company intranet.",
        timestamp: "00:00:10",
        screenshot: "Screenshot 1",
        screenshotIssue: false,
      },
      {
        step: 2,
        originalTitle: "Create leave request",
        originalDescription:
          "Select the leave type and enter the requested dates.",
        title: "Create leave request",
        description:
          "Select the leave type and enter the requested dates.",
        timestamp: "00:00:41",
        screenshot: "Screenshot 2",
        screenshotIssue: false,
      },
      {
        step: 3,
        originalTitle: "Submit request",
        originalDescription:
          "Review the leave details and submit the request for approval.",
        title: "Submit request",
        description:
          "Review the leave details and submit the request for approval.",
        timestamp: "00:01:03",
        screenshot: "Screenshot 3",
        screenshotIssue: false,
      },
    ],
  },
  {
    id: 4,
    recordingId: 6,
    title: "Customer Support Ticket SOP",
    sourceRecording: "Support Ticket Handling",
    status: "Needs Review",
    stepsCount: 5,
    screenshotsCount: 5,
    updatedAt: "2026-06-19",
    reviewerNotes: "",
    steps: [
      {
        step: 1,
        originalTitle: "Open support dashboard",
        originalDescription:
          "Open the support dashboard and review the assigned ticket queue.",
        title: "Open support dashboard",
        description:
          "Open the support dashboard and review the assigned ticket queue.",
        timestamp: "00:00:09",
        screenshot: "Screenshot 1",
        screenshotIssue: false,
      },
      {
        step: 2,
        originalTitle: "Select a customer ticket",
        originalDescription:
          "Choose the customer ticket that requires follow-up or resolution.",
        title: "Select a customer ticket",
        description:
          "Choose the customer ticket that requires follow-up or resolution.",
        timestamp: "00:00:28",
        screenshot: "Screenshot 2",
        screenshotIssue: false,
      },
      {
        step: 3,
        originalTitle: "Review customer details",
        originalDescription:
          "Check the customer message, account information, and previous notes.",
        title: "Review customer details",
        description:
          "Check the customer message, account information, and previous notes.",
        timestamp: "00:00:52",
        screenshot: "Screenshot 3",
        screenshotIssue: false,
      },
      {
        step: 4,
        originalTitle: "Add internal note",
        originalDescription:
          "Write a short internal note to document the investigation result.",
        title: "Add internal note",
        description:
          "Write a short internal note to document the investigation result.",
        timestamp: "00:01:16",
        screenshot: "Screenshot 4",
        screenshotIssue: false,
      },
      {
        step: 5,
        originalTitle: "Send response",
        originalDescription:
          "Send the response to the customer and update the ticket status.",
        title: "Send response",
        description:
          "Send the response to the customer and update the ticket status.",
        timestamp: "00:01:40",
        screenshot: "Screenshot 5",
        screenshotIssue: false,
      },
    ],
  },
];