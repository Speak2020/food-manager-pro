/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import AIAssistant from './pages/AIAssistant';
import Achievements from './pages/Achievements';
import AdminAnalytics from './pages/AdminAnalytics';
import AdminDashboard from './pages/AdminDashboard';
import Analytics from './pages/Analytics';
import CrisisMode from './pages/CrisisMode';
import Flashcards from './pages/Flashcards';
import Home from './pages/Home';
import InteractiveLab from './pages/InteractiveLab';
import Intro from './pages/Intro';
import Landing from './pages/Landing';
import ModuleDetail from './pages/ModuleDetail';
import PracticeExams from './pages/PracticeExams';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Profile from './pages/Profile';
import Resources from './pages/Resources';
import SanitationStation from './pages/SanitationStation';
import Scenarios from './pages/Scenarios';
import ScheduleExam from './pages/ScheduleExam';
import SmartFridge from './pages/SmartFridge';
import StaffHealth from './pages/StaffHealth';
import StudyPath from './pages/StudyPath';
import TCSTracker from './pages/TCSTracker';
import TempChecker from './pages/TempChecker';
import TermsOfService from './pages/TermsOfService';
import TestSubscriptions from './pages/TestSubscriptions';
import TestSwitcher from './pages/TestSwitcher';
import TrainingFacility from './pages/TrainingFacility';
import TrainingModules from './pages/TrainingModules';
import UserManagement from './pages/UserManagement';
import WeekDetail from './pages/WeekDetail';
import __Layout from './Layout.jsx';


export const PAGES = {
    "AIAssistant": AIAssistant,
    "Achievements": Achievements,
    "AdminAnalytics": AdminAnalytics,
    "AdminDashboard": AdminDashboard,
    "Analytics": Analytics,
    "CrisisMode": CrisisMode,
    "Flashcards": Flashcards,
    "Home": Home,
    "InteractiveLab": InteractiveLab,
    "Intro": Intro,
    "Landing": Landing,
    "ModuleDetail": ModuleDetail,
    "PracticeExams": PracticeExams,
    "PrivacyPolicy": PrivacyPolicy,
    "Profile": Profile,
    "Resources": Resources,
    "SanitationStation": SanitationStation,
    "Scenarios": Scenarios,
    "ScheduleExam": ScheduleExam,
    "SmartFridge": SmartFridge,
    "StaffHealth": StaffHealth,
    "StudyPath": StudyPath,
    "TCSTracker": TCSTracker,
    "TempChecker": TempChecker,
    "TermsOfService": TermsOfService,
    "TestSubscriptions": TestSubscriptions,
    "TestSwitcher": TestSwitcher,
    "TrainingFacility": TrainingFacility,
    "TrainingModules": TrainingModules,
    "UserManagement": UserManagement,
    "WeekDetail": WeekDetail,
}

export const pagesConfig = {
    mainPage: "Landing",
    Pages: PAGES,
    Layout: __Layout,
};