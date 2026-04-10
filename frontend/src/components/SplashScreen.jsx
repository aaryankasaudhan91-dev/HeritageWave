import React from 'react';

function SplashScreen() {
    return (
        <div style={{
            height: "100vh",
            width: "100vw",
            backgroundColor: "#0f172a", // Dark modern background
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 9999
        }}>
            {/* A simple CSS animation for the logo */}
            <h1 style={{
                fontSize: "3.5rem",
                color: "#4f46e5",
                letterSpacing: "2px",
                animation: "pulse 2s infinite"
            }}>
                HeritageWeave
            </h1>
            <p style={{ color: "#94a3b8", marginTop: "10px", fontSize: "1.2rem" }}>
                Loading Arbitration Engine...
            </p>

            {/* Add this simple keyframe animation inline for the pulse effect */}
            <style>
                {`
          @keyframes pulse {
            0% { opacity: 0.6; transform: scale(0.98); }
            50% { opacity: 1; transform: scale(1.02); }
            100% { opacity: 0.6; transform: scale(0.98); }
          }
        `}
            </style>
        </div>
    );
}

export default SplashScreen;