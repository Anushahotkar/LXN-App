import React from 'react';
import Logo from './Logo';
import XIcon from '../icons/XIcon';
import BarChartIcon from '../icons/BarChartIcon';
import UsersIcon from '../icons/UsersIcon';
import TargetIcon from '../icons/TargetIcon';
import TrendingUpIcon from '../icons/TrendingUpIcon';
import MapIcon from '../icons/MapIcon';
import FileTextIcon from '../icons/FileTextIcon';
import SunIcon from '../icons/SunIcon';
import CheckIcon from '../icons/CheckIcon';
import DownloadIcon from '../icons/DownloadIcon';
import DollarSignIcon from '../icons/DollarSignIcon';
import BriefcaseIcon from '../icons/BriefcaseIcon';
import CalendarIcon from '../icons/CalendarIcon';
import TvIcon from '../icons/TvIcon';
import MicIcon from '../icons/MicIcon';
import PieChartIcon from '../icons/PieChartIcon';
import LineChartIcon from "../icons/LineChartIcon";
// import ChevronRightIcon from '../icons/ChevronRightIcon';

// Data structure for the navigation items
const navData = {
    'Campaign Manager': [
        { name: 'Overview', icon: <BarChartIcon /> },
        { name: 'Budget Control', icon: <DollarSignIcon /> },
        { name: 'AI Predictions', icon: <TrendingUpIcon /> },
        { name: 'Volunteer Stats', icon: <UsersIcon /> },
        { name: 'Constituency Trends', icon: <MapIcon /> },
        { name: 'Alerts & Insights', icon: <FileTextIcon /> },
    ],
    'Data Analyst': [
        { name: 'Main Dashboard', icon: <BarChartIcon /> },
        { name: 'Data Pipeline & Validation', icon: <LineChartIcon /> },
        { name: 'Model Performance', icon: <TrendingUpIcon /> },
    ],
    'Candidate': [
        { name: 'Main Dashboard', icon: <BarChartIcon /> },
        { name: 'Daily Briefing', icon: <SunIcon /> },
        { name: 'Speeches & Talking Points', icon: <MicIcon /> },
    ],
    'Field Organizer': [
        { name: 'Main Dashboard', icon: <BarChartIcon /> },
        { name: 'Volunteer Management', icon: <UsersIcon /> },
        { name: 'GOTV Dashboard', icon: <BarChartIcon /> },
    ],
    'Communications Director': [
        { name: 'Main Dashboard', icon: <BarChartIcon /> },
        { name: 'Press Release Management', icon: <FileTextIcon /> },
        { name: 'Social Media Planner', icon: <CalendarIcon /> },
    ],
};

const DashboardSidebar = ({ userRole, activeScreen, setActiveScreen, isOpen, setIsOpen }) => {
    const sidebarContent = (
        <>
            {/* Header section with text and logo */}
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 mb-2">AI Powered Election Campaign Dashboard</p>
                <div className="flex justify-between items-center">
                    <Logo className="w-24 h-12" /> {/* Increased logo size */}
                    <button onClick={() => setIsOpen(false)} className="md:hidden text-gray-400 hover:text-gray-600 transition-colors">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
            {/* Navigation */}
            <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-120px)]">
                {(navData[userRole] || []).map(item => (
                   
                    <button
                        key={item.name}
                        onClick={() => { setActiveScreen(item.name); setIsOpen(false); }}
                        className={`w-full flex items-center justify-between space-x-3 px-4 py-3 rounded-lg font-medium transition-all text-left group
                            ${item.name === activeScreen
                                ? 'bg-[#18A2B8] text-white shadow-md'
                                : 'text-gray-600 dark:text-gray-400'
                            }`}
                        style={item.name === activeScreen ? { borderLeft: '4px solid #8B5CF6' } : {}}
                    >
                        <div className="flex items-center space-x-3">
                            <div className={`
                                ${item.name === activeScreen
                                    ? 'text-white'
                                    : 'text-gray-400 group-hover:text-black dark:group-hover:text-white'
                                }`}
                            >
                                {item.icon}
                            </div>
                            <span>{item.name}</span>
                        </div>
                         <span className={`text-transparent group-hover:text-black transition-colors dark:group-hover:text-white ${item.name === activeScreen ? 'text-black dark:text-white' : ''}`}>
                            <i class="bi bi-caret-right-fill"></i>
                        </span>
                    </button>
                ))}
            </nav>
        </>
    );

    return (
        <>
            {/* Mobile Sidebar */}
            <div
                className={`fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden transition-opacity duration-300
                    ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setIsOpen(false)}
            ></div>
            <aside
                className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 shadow-lg z-50 transform transition-transform duration-300 md:hidden
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                {sidebarContent}
            </aside>

            {/* Desktop Sidebar */}
            <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 hidden md:flex flex-col flex-shrink-0">
                {sidebarContent}
            </aside>
        </>
    );
};

export default DashboardSidebar;