import { useEffect, useState } from 'react';

interface LuxuryWatchProps {
    size?: number;
    className?: string;
}

const LuxuryWatch = ({ size = 320, className = '' }: LuxuryWatchProps) => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const hours = time.getHours() % 12;
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();

    // Smooth hand angles
    const hourAngle = (hours * 30) + (minutes * 0.5);
    const minuteAngle = (minutes * 6) + (seconds * 0.1);
    const secondAngle = seconds * 6;

    const center = size / 2;
    const radius = size / 2;
    const outerRadius = radius - 10;

    // Hand dimensions
    const hourHandLength = radius * 0.5;
    const minuteHandLength = radius * 0.75;
    const secondHandLength = radius * 0.8;

    return (
        <div className={`relative ${className}`} style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <defs>
                    <linearGradient id="metalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#e6e6e6" />
                        <stop offset="25%" stopColor="#ffffff" />
                        <stop offset="50%" stopColor="#a6a6a6" />
                        <stop offset="75%" stopColor="#ffffff" />
                        <stop offset="100%" stopColor="#808080" />
                    </linearGradient>

                    <linearGradient id="metalDark" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#808080" />
                        <stop offset="50%" stopColor="#b3b3b3" />
                        <stop offset="100%" stopColor="#4d4d4d" />
                    </linearGradient>

                    <radialGradient id="dialGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#1f1f1f" />
                        <stop offset="70%" stopColor="#0a0a0a" />
                        <stop offset="100%" stopColor="#000000" />
                    </radialGradient>
                    
                    <linearGradient id="glassReflection" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
                        <stop offset="35%" stopColor="rgba(255,255,255,0.05)" />
                        <stop offset="50%" stopColor="rgba(255,255,255,0)" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>

                    <filter id="innerShadow">
                        <feOffset dx="0" dy="0"/>
                        <feGaussianBlur stdDeviation="8" result="offset-blur"/>
                        <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse"/>
                        <feFlood floodColor="black" floodOpacity="0.9" result="color"/>
                        <feComposite operator="in" in="color" in2="inverse" result="shadow"/>
                        <feComposite operator="over" in="shadow" in2="SourceGraphic"/>
                    </filter>

                    <filter id="dropShadow" x="-30%" y="-30%" width="160%" height="160%">
                        <feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#000" floodOpacity="0.65" />
                    </filter>
                    
                    <filter id="lightShadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.5" />
                    </filter>
                </defs>

                {/* 1. Outer Bezel (Case) */}
                <circle cx={center} cy={center} r={radius} fill="url(#metalGradient)" />
                <circle cx={center} cy={center} r={radius - 3} fill="url(#metalDark)" />
                <circle cx={center} cy={center} r={radius - 5} fill="url(#metalGradient)" />
                <circle cx={center} cy={center} r={outerRadius} fill="url(#metalDark)" />

                {/* 2. Inner Dial with Inner Shadow */}
                <circle cx={center} cy={center} r={outerRadius - 2} fill="url(#dialGradient)" filter="url(#innerShadow)" />

                {/* 3. Outer Tick Track (Seconds/Minutes) */}
                {Array.from({ length: 60 }, (_, i) => {
                    const isHour = i % 5 === 0;
                    const angle = (i * 6 - 90) * (Math.PI / 180);
                    const rLinkStart = outerRadius - 4;
                    const rLineEnd = isHour ? outerRadius - 12 : outerRadius - 8;

                    return (
                        <line
                            key={`tick-${i}`}
                            x1={center + rLinkStart * Math.cos(angle)}
                            y1={center + rLinkStart * Math.sin(angle)}
                            x2={center + rLineEnd * Math.cos(angle)}
                            y2={center + rLineEnd * Math.sin(angle)}
                            stroke={isHour ? "#ffffff" : "#666"}
                            strokeWidth={isHour ? 2 : 1}
                            opacity={isHour ? 0.9 : 0.6}
                        />
                    );
                })}

                {/* 4. Hour Indices - 3D Beveled Markers */}
                {Array.from({ length: 12 }, (_, i) => {
                    const angle = (i * 30 - 90) * (Math.PI / 180);
                    const rIndexCentroid = radius * 0.82;

                    return (
                        <g key={`idx-${i}`} filter="url(#lightShadow)">
                            {/* Base Metallic Marker */}
                            <rect
                                x={-3.5}
                                y={-9}
                                width={7}
                                height={18}
                                fill="url(#metalGradient)"
                                transform={`translate(${center + rIndexCentroid * Math.cos(angle)}, ${center + rIndexCentroid * Math.sin(angle)}) rotate(${i * 30 + 90})`}
                                rx={1.5}
                            />
                            {/* Inner Lume (Glow/Phosphorescent paint) */}
                            <rect
                                x={-1.5}
                                y={-7}
                                width={3}
                                height={14}
                                fill="#eafad2"
                                transform={`translate(${center + rIndexCentroid * Math.cos(angle)}, ${center + rIndexCentroid * Math.sin(angle)}) rotate(${i * 30 + 90})`}
                                rx={1}
                            />
                        </g>
                    );
                })}

                {/* 5. Numeric Markings (1-12) */}
                {Array.from({ length: 12 }, (_, i) => {
                    const numValue = i === 0 ? 12 : i;
                    const numStr = numValue.toString();
                    const angle = (i * 30 - 90) * (Math.PI / 180);
                    const textRadius = radius * 0.62;

                    return (
                        <text
                            key={`num-${i}`}
                            x={center + textRadius * Math.cos(angle)}
                            y={center + textRadius * Math.sin(angle)}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill="#d9d9d9"
                            fontSize={size * 0.075}
                            fontFamily="'Inter', sans-serif"
                            fontWeight="600"
                            filter="url(#lightShadow)"
                        >
                            {numStr}
                        </text>
                    );
                })}

                {/* Brand Logo / Text */}
                <text
                    x={center}
                    y={center - radius * 0.35}
                    textAnchor="middle"
                    fill="#e6e6e6"
                    fontSize={size * 0.04}
                    fontFamily="'Playfair Display', serif"
                    fontWeight="700"
                    letterSpacing="2"
                    opacity="0.9"
                >
                    SULESH
                </text>
                <text
                    x={center}
                    y={center - radius * 0.28}
                    textAnchor="middle"
                    fill="#a6a6a6"
                    fontSize={size * 0.02}
                    fontFamily="'Inter', sans-serif"
                    fontWeight="500"
                    letterSpacing="1.5"
                    opacity="0.8"
                >
                    AUTOMATIC
                </text>

                {/* 6. Hands */}
                
                {/* Hour Hand - Faceted Sword Shape */}
                <g transform={`rotate(${hourAngle}, ${center}, ${center})`} filter="url(#dropShadow)">
                    {/* Left Bevel */}
                    <polygon
                        points={`${center},${center - hourHandLength} ${center},${center} ${center - 5},${center - hourHandLength + 20}`}
                        fill="url(#metalGradient)"
                    />
                    {/* Right Bevel */}
                    <polygon
                        points={`${center},${center - hourHandLength} ${center + 5},${center - hourHandLength + 20} ${center},${center}`}
                        fill="url(#metalDark)"
                    />
                    {/* Reverse counterbalance left */}
                    <polygon
                        points={`${center},${center + 15} ${center},${center} ${center - 3},${center}`}
                        fill="url(#metalGradient)"
                    />
                    {/* Reverse counterbalance right */}
                    <polygon
                        points={`${center},${center + 15} ${center},${center} ${center + 3},${center}`}
                        fill="url(#metalDark)"
                    />
                    {/* Lume strip */}
                    <polygon
                        points={`${center},${center - hourHandLength + 6} ${center + 1.5},${center - hourHandLength + 22} ${center + 1.5},${center - 6} ${center - 1.5},${center - 6} ${center - 1.5},${center - hourHandLength + 22}`}
                        fill="#eafad2"
                        opacity="0.95"
                    />
                </g>

                {/* Minute Hand - Faceted Sword Shape (Longer/Thinner) */}
                <g transform={`rotate(${minuteAngle}, ${center}, ${center})`} filter="url(#dropShadow)">
                    {/* Left Bevel */}
                    <polygon
                        points={`${center},${center - minuteHandLength} ${center},${center} ${center - 4},${center - minuteHandLength + 20}`}
                        fill="url(#metalGradient)"
                    />
                    {/* Right Bevel */}
                    <polygon
                        points={`${center},${center - minuteHandLength} ${center + 4},${center - minuteHandLength + 20} ${center},${center}`}
                        fill="url(#metalDark)"
                    />
                    {/* Reverse counterbalance left */}
                    <polygon
                        points={`${center},${center + 15} ${center},${center} ${center - 2.5},${center}`}
                        fill="url(#metalGradient)"
                    />
                    {/* Reverse counterbalance right */}
                    <polygon
                        points={`${center},${center + 15} ${center},${center} ${center + 2.5},${center}`}
                        fill="url(#metalDark)"
                    />
                    {/* Lume strip */}
                    <polygon
                        points={`${center},${center - minuteHandLength + 6} ${center + 1},${center - minuteHandLength + 22} ${center + 1},${center - 8} ${center - 1},${center - 8} ${center - 1},${center - minuteHandLength + 22}`}
                        fill="#eafad2"
                        opacity="0.95"
                    />
                </g>

                {/* Second Hand - Needle with counterbalance */}
                <g transform={`rotate(${secondAngle}, ${center}, ${center})`} filter="url(#dropShadow)">
                    {/* Main needle */}
                    <line
                        x1={center} y1={center + 25}
                        x2={center} y2={center - secondHandLength}
                        stroke="#ff3333" // Red accent for sporty luxury look
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                    {/* Counterbalance circle */}
                    <circle cx={center} cy={center + 15} r={4} fill="#050505" stroke="#ff3333" strokeWidth="1.5" />
                </g>

                {/* Center Pin Cap - 3D Metallic */}
                <circle cx={center} cy={center} r={3} fill="url(#metalDark)" filter="url(#dropShadow)" />
                <circle cx={center} cy={center} r={1.5} fill="url(#metalGradient)" />

                {/* 7. Sapphire Crystal Glass Reflection */}
                <path
                    d={`M ${center - radius + 2} ${center} A ${radius - 2} ${radius - 2} 0 0 1 ${center + radius - 2} ${center} C ${center + radius - 2} ${center * 0.4} ${center - radius + 2} ${center * 0.4} ${center - radius + 2} ${center}`}
                    fill="url(#glassReflection)"
                />

                {/* Extreme highlight ring on bezel */}
                <circle
                    cx={center}
                    cy={center}
                    r={radius - 1}
                    fill="none"
                    stroke="url(#metalGradient)"
                    strokeWidth="1"
                    strokeOpacity="0.4"
                />
            </svg>
        </div>
    );
};

export default LuxuryWatch;
