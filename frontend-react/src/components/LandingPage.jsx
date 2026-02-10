import React, { useState, useEffect } from 'react';

const LandingPage = ({ onLogin }) => {
    const [showLogin, setShowLogin] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Simple mock auth
        if (username && password) {
            onLogin();
        }
    };

    return (
        <div className="relative w-full h-screen overflow-hidden bg-black text-white font-rajdhani">
            {/* Background Video/Effect */}
            <div className="absolute inset-0 z-0 opacity-40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-800 via-black to-black"></div>
                <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
            </div>

            {/* Navigation */}
            <nav className="relative z-20 flex justify-between items-center px-10 py-6 border-b border-gray-800 bg-black/80 backdrop-blur-md">
                <div className="text-3xl font-orbitron font-bold tracking-wider text-white">
                    A.E.G.I.S <span className="text-sm text-hud-cyan ml-2 tracking-normal">v2.0</span>
                </div>
                <div className="hidden md:flex space-x-8 text-lg font-medium tracking-wide">
                    <a href="#hero" className="hover:text-hud-cyan transition-colors duration-300">HOME</a>
                    <a href="#capabilities" className="hover:text-hud-cyan transition-colors duration-300">CAPABILITIES</a>
                    <a href="#mission" className="hover:text-hud-cyan transition-colors duration-300">MISSION</a>
                </div>
                <button
                    onClick={() => setShowLogin(true)}
                    className="bg-military-green/20 hover:bg-military-green/40 border border-military-green text-hud-cyan px-6 py-2 rounded-none font-bold tracking-widest transition-all duration-300 hover:shadow-[0_0_15px_rgba(75,83,32,0.5)]"
                >
                    SYSTEM ACCESS
                </button>
            </nav>

            {/* Hero Section */}
            <div id="hero" className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
                <h1 className="text-6xl md:text-8xl font-orbitron font-black mb-4 tracking-tighter animate-pulse text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                    AUTONOMOUS ENGAGEMENT
                </h1>
                <h2 className="text-2xl md:text-4xl font-rajdhani font-medium text-hud-cyan mb-8 tracking-[0.5em]">
                    & GUIDED INTERCEPTION SYSTEM
                </h2>
                <p className="max-w-2xl text-gray-400 text-lg md:text-xl mb-12 leading-relaxed">
                    Next-Generation Aerial Defense & Surveillance Architecture.
                    Integrating advanced computer vision with autonomous tracking protocols.
                </p>

                {/* Decorative Radar Element */}
                <div className="relative w-64 h-64 md:w-96 md:h-96 border border-hud-cyan/30 rounded-full flex items-center justify-center mb-12 animate-[spin_10s_linear_infinite]">
                    <div className="absolute w-full h-[1px] bg-hud-cyan/50 top-1/2 left-0 transform -translate-y-1/2"></div>
                    <div className="absolute h-full w-[1px] bg-hud-cyan/50 top-0 left-1/2 transform -translate-x-1/2"></div>
                    <div className="w-2/3 h-2/3 border border-hud-cyan/20 rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                </div>
            </div>

            {/* Login Modal */}
            {showLogin && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
                    <div className="relative bg-gray-900 border border-hud-cyan/50 p-8 w-full max-w-md shadow-[0_0_50px_rgba(0,240,255,0.1)]">
                        <button
                            onClick={() => setShowLogin(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                        >
                            <i className="fas fa-times text-2xl"></i>
                        </button>

                        <h2 className="text-3xl font-orbitron text-hud-cyan mb-8 text-center tracking-widest">
                            IDENTITY VERIFICATION
                        </h2>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="group relative">
                                <i className="fas fa-user absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-hud-cyan transition-colors"></i>
                                <input
                                    type="text"
                                    placeholder="OPERATOR ID"
                                    required
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full bg-black border border-gray-700 focus:border-hud-cyan text-white py-3 pl-12 pr-4 outline-none transition-all placeholder-gray-600 font-code"
                                />
                            </div>
                            <div className="group relative">
                                <i className="fas fa-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-hud-cyan transition-colors"></i>
                                <input
                                    type="password"
                                    placeholder="ACCESS CODE"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-black border border-gray-700 focus:border-hud-cyan text-white py-3 pl-12 pr-4 outline-none transition-all placeholder-gray-600 font-code"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-hud-cyan/10 hover:bg-hud-cyan/20 border border-hud-cyan text-hud-cyan font-bold py-3 mt-4 tracking-widest transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]"
                            >
                                AUTHENTICATE
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LandingPage;
