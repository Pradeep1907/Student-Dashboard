import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Timetable from './pages/Timetable';
import Content from './pages/Content';
import Moodle from './pages/Moodle';
import Grades from './pages/Grades';
import Interaction from './pages/Interaction';
import AcademicCalendar from './pages/AcademicCalendar';
import StudentSupportHub from './pages/StudentSupportHub';
import Announcement from './pages/Announcement';
import ManageInternship from './pages/ManageInternship';
import AddInternship from './pages/AddInternship';

// New Course Sub-pages
import CoursePrerequisites from './pages/CoursePrerequisites';
import CourseCatalogue from './pages/CourseCatalogue';

// New Grade Sub-pages
import AcademicTrackingView from './pages/AcademicTrackingView';
import CourseFeedbackEntry from './pages/CourseFeedbackEntry';
import MidSemesterFeedback from './pages/MidSemesterFeedback';
import CourseReportDegreeStatus from './pages/CourseReportDegreeStatus';
import PassFailPolicy from './pages/PassFailPolicy';

// Updated Registration Sub-pages
import CoursePreregistration from './pages/CoursePreregistration';
import CourseRegistrationPage from './pages/CourseRegistrationPage';
import DSRegistration from './pages/DSRegistration';
import CourseWiseRegistration from './pages/CourseWiseRegistration';
import TPRegistration from './pages/TPRegistration';
import DropCourseRequest from './pages/DropCourseRequest';
import AuditRegistrationForm from './pages/AuditRegistrationForm';
import CreateISM from './pages/CreateISM';
import JoinISM from './pages/JoinISM';
import SummerAbroadApplication from './pages/SummerAbroadApplication';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/content" element={<Content />} />
        <Route path="/moodle" element={<Moodle />} />
        <Route path="/grades" element={<Grades />} />
        <Route path="/interaction" element={<Interaction />} />
        <Route path="/calendar" element={<AcademicCalendar />} />
        
        {/* Manage Requests Sub-routes */}
        <Route path="/requests/announcement" element={<Announcement />} />
        <Route path="/requests/internship" element={<ManageInternship />} />
        <Route path="/requests/internship/add" element={<AddInternship />} />
        
        <Route path="/courses/content" element={<Content />} />
        <Route path="/courses/prerequisites" element={<CoursePrerequisites />} />
        <Route path="/courses/catalogue" element={<CourseCatalogue />} />
        <Route path="/courses/timetable" element={<Timetable />} />

        {/* Grades and Evaluations Sub-routes */}
        <Route path="/grades" element={<Grades />} />
        <Route path="/grades/tracking" element={<AcademicTrackingView />} />
        <Route path="/grades/feedback" element={<CourseFeedbackEntry />} />
        <Route path="/grades/mid-sem" element={<MidSemesterFeedback />} />
        <Route path="/grades/report" element={<CourseReportDegreeStatus />} />
        <Route path="/grades/pass-fail" element={<PassFailPolicy />} />

        <Route path="/support" element={<StudentSupportHub />} />
        
        {/* Updated Registration Sub-routes */}
        <Route path="/registration/prereg" element={<CoursePreregistration />} />
        <Route path="/registration/main" element={<CourseRegistrationPage />} />
        <Route path="/registration/ds" element={<DSRegistration />} />
        <Route path="/registration/report" element={<CourseWiseRegistration />} />
        <Route path="/registration/tp" element={<TPRegistration />} />
        <Route path="/registration/drop" element={<DropCourseRequest />} />
        <Route path="/registration/audit" element={<AuditRegistrationForm />} />
        <Route path="/registration/create-ism" element={<CreateISM />} />
        <Route path="/registration/join-ism" element={<JoinISM />} />
        <Route path="/registration/abroad" element={<SummerAbroadApplication />} />

        <Route path="/" element={<Navigate to="/login" replace />} />
        {/* Fallback for undefined routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
