import AIAssistant from './pages/AIAssistant';
import Achievements from './pages/Achievements';
import CrisisMode from './pages/CrisisMode';
import Flashcards from './pages/Flashcards';
import Home from './pages/Home';
import Intro from './pages/Intro';
import Landing from './pages/Landing';
import PracticeExams from './pages/PracticeExams';
import Profile from './pages/Profile';
import SanitationStation from './pages/SanitationStation';
import Scenarios from './pages/Scenarios';
import SmartFridge from './pages/SmartFridge';
import StaffHealth from './pages/StaffHealth';
import StudyPath from './pages/StudyPath';
import TCSTracker from './pages/TCSTracker';
import TempChecker from './pages/TempChecker';
import TrainingFacility from './pages/TrainingFacility';
import WeekDetail from './pages/WeekDetail';
import Resources from './pages/Resources';
import ScheduleExam from './pages/ScheduleExam';
import __Layout from './Layout.jsx';


export const PAGES = {
    "AIAssistant": AIAssistant,
    "Achievements": Achievements,
    "CrisisMode": CrisisMode,
    "Flashcards": Flashcards,
    "Home": Home,
    "Intro": Intro,
    "Landing": Landing,
    "PracticeExams": PracticeExams,
    "Profile": Profile,
    "SanitationStation": SanitationStation,
    "Scenarios": Scenarios,
    "SmartFridge": SmartFridge,
    "StaffHealth": StaffHealth,
    "StudyPath": StudyPath,
    "TCSTracker": TCSTracker,
    "TempChecker": TempChecker,
    "TrainingFacility": TrainingFacility,
    "WeekDetail": WeekDetail,
    "Resources": Resources,
    "ScheduleExam": ScheduleExam,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};