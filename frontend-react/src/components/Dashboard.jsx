import React, { useState, useEffect } from 'react';

const Dashboard = ({ onLogout }) => {
    const [status, setStatus] = useState('ONLINE');
    const [mode, setMode] = useState('SEARCH');
    const [targets, setTargets] = useState([]);

    // Connect to backend for status updates (polling for now, or websocket later)
    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const res = await fetch('http://localhost:5000/system/status'); // Verify port
                const data = await res.json();
                if (data) {
                    setStatus(data.status);
                    setMode(data.mode);
                }
            } catch (err) {
                console.error("Backend connection failed", err);
                setStatus("OFFLINE");
            }
        };

        const interval = setInterval(fetchStatus, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex h-screen bg-black text-white font-rajdhani overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col">
                <div className="p-6 border-b border-gray-800">
                    <h1 className="text-2xl font-orbitron font-bold text-hud-cyan tracking-wider">A.E.G.I.S</h1>
                    <p className="text-xs text-gray-500 mt-1">TACTICAL DASHBOARD</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <NavItem icon="fa-video" label="LIVE FEED" active />
                    <NavItem icon="fa-map" label="TACTICAL MAP" />
                    <NavItem icon="fa-database" label="LOGS" />
                    <NavItem icon="fa-cog" label="SETTINGS" />
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <div className="bg-red-900/20 border border-red-500/30 p-3 rounded mb-4">
                        <p className="text-red-400 text-xs font-bold mb-1">ALERT LEVEL</p>
                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                            <div className="h-full bg-red-500 w-3/4 animate-pulse"></div>
                        </div>
                    </div>
                    <button
                        onClick={onLogout}
                        className="w-full border border-gray-600 hover:border-white text-gray-400 hover:text-white py-2 transition-colors text-sm tracking-widest"
                    >
                        LOGOUT
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                {/* Top Status Bar */}
                <header className="h-16 bg-gray-900/50 border-b border-gray-800 flex items-center justify-between px-6 backdrop-blur">
                    <div className="flex space-x-6">
                        <StatusIndicator label="SYSTEM" value={status} color={status === 'ONLINE' ? 'green' : 'red'} />
                        <StatusIndicator label="MODE" value={mode} color="blue" />
                        <StatusIndicator label="CAMS" value="ACTIVE [1]" color="green" />
                    </div>
                    <div className="text-gray-400 font-mono text-sm">
                        {new Date().toLocaleTimeString()}
                    </div>
                </header>

                {/* Workspace */}
                <div className="flex-1 p-6 relative">
                    {/* Main Video Feed Area */}
                    <div className="w-full h-full relative border border-gray-700 bg-black rounded-lg overflow-hidden group">

                        {/* The actual video stream */}
                        <img
                            src="http://localhost:5000/video_feed"
                            alt="Live Feed"
                            className="w-full h-full object-contain"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "https://via.placeholder.com/800x450?text=NO+SIGNAL+Connect+Backend";
                            }}
                        />

                        {/* HUD Overlay (Static for now, but visuals add immersion) */}
                        <div className="absolute inset-0 pointer-events-none">
                            {/* Corner Brackets */}
                            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-hud-cyan/50"></div>
                            <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-hud-cyan/50"></div>
                            <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-hud-cyan/50"></div>
                            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-hud-cyan/50"></div>

                            {/* Center Crosshair using CSS */}
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-white/30 rounded-full flex items-center justify-center">
                                <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                            </div>
                        </div>

                        {/* Overlay Info */}
                        <div className="absolute bottom-6 left-6 bg-black/50 backdrop-blur px-4 py-2 border-l-4 border-hud-cyan">
                            <p className="text-xs text-aud-cyan font-bold tracking-widest">CAM-01 FEED</p>
                            <p className="text-lg font-orbitron">LAT: 34.0532 | LON: -118.2435</p>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};

// Helper Components
const NavItem = ({ icon, label, active }) => (
    <button className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors ${active ? 'bg-hud-cyan/10 text-hud-cyan border-r-2 border-hud-cyan' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>
        <i className={`fas ${icon} w-5 text-center`}></i>
        <span className="font-medium tracking-wider text-sm">{label}</span>
    </button>
);

const StatusIndicator = ({ label, value, color }) => {
    const colorClass = {
        green: 'text-green-500',
        red: 'text-red-500',
        blue: 'text-blue-400',
    }[color] || 'text-white';

    return (
        <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 font-bold tracking-widest">{label}</span>
            <span className={`text-md font-orbitron font-medium ${colorClass}`}>{value}</span>
        </div>
    );
};

export default Dashboard;
