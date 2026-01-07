import AIAssistant from './pages/AIAssistant';
import Achievements from './pages/Achievements';
import CrisisMode from './pages/CrisisMode';
import Flashcards from './pages/Flashcards';
import Home from './pages/Home';
import Landing from './pages/Landing';
import PracticeExams from './pages/PracticeExams';
import Resources from './pages/Resources';
import SanitationStation from './pages/SanitationStation';
import SmartFridge from './pages/SmartFridge';
import StaffHealth from './pages/StaffHealth';
import TCSTracker from './pages/TCSTracker';
import TempChecker from './pages/TempChecker';
import WeekDetail from './pages/WeekDetail';
import Intro from './pages/Intro';
import TrainingFacility from './pages/TrainingFacility';
import __Layout from './Layout.jsx';


export const PAGES = {
    "AIAssistant": AIAssistant,
    "Achievements": Achievements,
    "CrisisMode": CrisisMode,
    "Flashcards": Flashcards,
    "Home": Home,
    "Landing": Landing,
    "PracticeExams": PracticeExams,
    "Resources": Resources,
    "SanitationStation": SanitationStation,
    "SmartFridge": SmartFridge,
    "StaffHealth": StaffHealth,
    "TCSTracker": TCSTracker,
    "TempChecker": TempChecker,
    "WeekDetail": WeekDetail,
    "Intro": Intro,
    "TrainingFacility": TrainingFacility,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};