import AIAssistant from './pages/AIAssistant';
import Achievements from './pages/Achievements';
import CrisisMode from './pages/CrisisMode';
import Flashcards from './pages/Flashcards';
import Home from './pages/Home';
import Intro from './pages/Intro';
import Landing from './pages/Landing';
import PracticeExams from './pages/PracticeExams';
import Resources from './pages/Resources';
import SanitationStation from './pages/SanitationStation';
import SmartFridge from './pages/SmartFridge';
import StaffHealth from './pages/StaffHealth';
import StudyPath from './pages/StudyPath';
import TCSTracker from './pages/TCSTracker';
import TempChecker from './pages/TempChecker';
import TrainingFacility from './pages/TrainingFacility';
import WeekDetail from './pages/WeekDetail';
import Scenarios from './pages/Scenarios';
import Profile from './pages/Profile';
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
    "Resources": Resources,
    "SanitationStation": SanitationStation,
    "SmartFridge": SmartFridge,
    "StaffHealth": StaffHealth,
    "StudyPath": StudyPath,
    "TCSTracker": TCSTracker,
    "TempChecker": TempChecker,
    "TrainingFacility": TrainingFacility,
    "WeekDetail": WeekDetail,
    "Scenarios": Scenarios,
    "Profile": Profile,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};