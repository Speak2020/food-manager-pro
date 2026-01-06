import Flashcards from './pages/Flashcards';
import Home from './pages/Home';
import Resources from './pages/Resources';
import SmartFridge from './pages/SmartFridge';
import StaffHealth from './pages/StaffHealth';
import TCSTracker from './pages/TCSTracker';
import TempChecker from './pages/TempChecker';
import WeekDetail from './pages/WeekDetail';
import CrisisMode from './pages/CrisisMode';
import SanitationStation from './pages/SanitationStation';
import Landing from './pages/Landing';
import PracticeExams from './pages/PracticeExams';
import Achievements from './pages/Achievements';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Flashcards": Flashcards,
    "Home": Home,
    "Resources": Resources,
    "SmartFridge": SmartFridge,
    "StaffHealth": StaffHealth,
    "TCSTracker": TCSTracker,
    "TempChecker": TempChecker,
    "WeekDetail": WeekDetail,
    "CrisisMode": CrisisMode,
    "SanitationStation": SanitationStation,
    "Landing": Landing,
    "PracticeExams": PracticeExams,
    "Achievements": Achievements,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};