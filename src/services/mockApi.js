// Simulation of a backend API service
const delay = (ms) => new Promise(res => setTimeout(res, ms));

export const mockApi = {
  getStudent: async () => {
    await delay(500);
    return {
      name: 'Alex Johnson',
      id: 'STU12345678',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      verified: true,
      major: 'Computer Science',
      year: '3rd Year',
      semester: 'Fall 2026'
    };
  },

  getNotifications: async () => {
    await delay(300);
    return [
      { id: 1, message: 'New assignment posted in Indian Civilisations', time: '10 mins ago', type: 'info', read: false },
      { id: 2, message: 'Attendance warning: Math 101 below 75%', time: '2 hours ago', type: 'warning', read: false },
      { id: 3, message: 'Fee payment successful', time: '1 day ago', type: 'success', read: true },
    ];
  },

  getCourses: async () => {
    await delay(400);
    return [
      {
        id: 1,
        courseName: "Indian Civilisations",
        faculty: "Dr. Arnab Kumar",
        attendance: 96,
        nextClass: "Today, 10:00 AM",
        venue: "AC-01-204",
        icon: "History",
        progress: 85,
        credits: 4
      },
      {
        id: 2,
        courseName: "Advanced Mathematics",
        faculty: "Prof. Sarah Miller",
        attendance: 88,
        nextClass: "Tomorrow, 02:00 PM",
        venue: "LB-02-105",
        icon: "Sigma",
        progress: 72,
        credits: 4
      },
      {
        id: 3,
        courseName: "Computer Networks",
        faculty: "Dr. James Wilson",
        attendance: 72,
        nextClass: "Wednesday, 09:00 AM",
        venue: "CS-LAB-01",
        icon: "Network",
        progress: 45,
        credits: 3
      }
    ];
  },

  getAttendanceStats: async () => {
    await delay(200);
    return {
      overall: 92,
      threshold: 75,
      history: [85, 88, 92, 90, 92]
    };
  }
};
