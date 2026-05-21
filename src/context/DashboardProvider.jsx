import { useState, useEffect } from 'react';
import { DashboardContext } from './DashboardContext';
import { mockApi } from '../services/mockApi';

export const DashboardProvider = ({ children }) => {
  const [student, setStudent] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [attendance, setAttendance] = useState(null);
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDashboard, setSelectedDashboard] = useState("AMS");

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [studentData, notifData, courseData, attendanceData] = await Promise.all([
        mockApi.getStudent(),
        mockApi.getNotifications(),
        mockApi.getCourses(),
        mockApi.getAttendanceStats()
      ]);
      setStudent(studentData);
      setNotifications(notifData);
      setCourses(courseData);
      setAttendance(attendanceData);
    } catch (error) {
      console.error("Failed to fetch dashboard data", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const [deadlines] = useState([
    { id: 1, title: 'Term Paper Submission', course: 'Indian Civilisations', date: 'May 15, 2026', priority: 'Urgent' },
    { id: 2, title: 'Lab Report 3', course: 'Computer Networks', date: 'May 18, 2026', priority: 'Upcoming' },
    { id: 3, title: 'Quiz 2 Preparation', course: 'Advanced Mathematics', date: 'May 20, 2026', priority: 'Upcoming' },
  ]);

  const [performance] = useState({
    cgpa: 3.85,
    ranking: 'Top 10%',
    trend: 'Improving',
  });

  const markNotificationAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const value = {
    student,
    notifications,
    attendance,
    courses,
    deadlines,
    performance,
    isLoading,
    selectedDashboard,
    setSelectedDashboard,
    markNotificationAsRead,
    clearNotifications,
    refreshData: fetchData
  };

  if (isLoading && !student) {
    return (
      <div className="min-h-screen bg-secondary flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
        <p className="text-sm font-bold text-primary uppercase tracking-widest animate-pulse">Initializing UniDash...</p>
      </div>
    );
  }

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
