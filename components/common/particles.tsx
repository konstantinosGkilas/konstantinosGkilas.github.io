import React from "react";

const PARTICLE_COUNT = 25;

const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  size: 2 + Math.random() * 4,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: 15 + Math.random() * 25,
  delay: Math.random() * 15,
  color: i % 2 === 0 ? "rgba(168, 85, 247, 0.15)" : "rgba(59, 130, 246, 0.15)",
}));

const ParticleBackground = React.memo(() => {
  return (
    <div className="fixed top-0 left-0 w-screen h-screen pointer-events-none -z-1 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: p.color,
            animation: `particle-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
        />
      ))}
      {/* Large ambient glow orbs */}
      <div
        className="absolute rounded-full"
        style={{
          width: "600px",
          height: "600px",
          top: "10%",
          left: "-10%",
          background: "radial-gradient(circle, rgba(124, 58, 237, 0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: "500px",
          height: "500px",
          top: "60%",
          right: "-10%",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
    </div>
  );
});

ParticleBackground.displayName = "ParticleBackground";

export default ParticleBackground;
