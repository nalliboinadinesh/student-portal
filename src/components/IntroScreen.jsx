import { useEffect, useState } from 'react';
import { BookOpen, TrendingUp, Award, BarChart3 } from 'lucide-react';

function IntroScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress animation
    const duration = 6000; // 6 seconds
    const interval = 50;
    const increment = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onComplete(), 500);
          return 100;
        }
        return prev + increment;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  const floatingElements = [
    { Icon: BookOpen, x: '15%', y: '20%', delay: '0s', size: 'w-16 h-16' },
    { Icon: TrendingUp, x: '75%', y: '25%', delay: '0.5s', size: 'w-20 h-20' },
    { Icon: Award, x: '20%', y: '70%', delay: '1s', size: 'w-14 h-14' },
    { Icon: BarChart3, x: '80%', y: '65%', delay: '1.5s', size: 'w-18 h-18' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'grid-move 20s linear infinite',
        }} />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-particle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }} />

      {/* Floating 3D Elements */}
      {floatingElements.map(({ Icon, x, y, delay, size }, index) => (
        <div
          key={index}
          className="absolute animate-float-3d"
          style={{
            left: x,
            top: y,
            animationDelay: delay,
          }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-blue-400 blur-2xl opacity-40 rounded-full" />
            <div className="relative bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-4 border border-white border-opacity-20 shadow-2xl">
              <Icon className={`${size} text-blue-200`} />
            </div>
          </div>
        </div>
      ))}

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        {/* Logo Container */}
        <div className="mb-8 animate-scale-in">
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 blur-3xl opacity-50 rounded-full animate-pulse-glow" />
            
            {/* Logo */}
            <div className="relative w-32 h-32 bg-white rounded-3xl flex items-center justify-center shadow-2xl transform hover:rotate-12 transition-transform duration-500">
              <div className="text-center">
                <span className="text-blue-900 font-bold text-5xl">CR</span>
              </div>
            </div>
          </div>
        </div>

        {/* College Name */}
        <div className="text-center mb-12 px-4 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            SIR C.R. REDDY
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-300 mb-6">
            POLYTECHNIC
          </h2>
          <div className="h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-blue-400 to-transparent rounded-full mb-6" />
          <p className="text-xl md:text-2xl text-blue-200 font-light">
            Student Academic Visualization Portal
          </p>
        </div>

        {/* Loading Progress */}
        <div className="w-96 max-w-md px-4 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden shadow-inner border border-blue-500 border-opacity-30">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white opacity-30 animate-shimmer" />
            </div>
          </div>
          <div className="flex justify-between mt-3 text-blue-300 text-sm">
            <span>Initializing Portal...</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 animate-fade-in-up" style={{ animationDelay: '1.5s' }}>
          {[
            { icon: '📚', label: 'Academic Data' },
            { icon: '📊', label: 'Visualizations' },
            { icon: '🎓', label: 'Student Records' },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 bg-white bg-opacity-10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white border-opacity-20 hover:scale-110 transition-transform">
                <span className="text-3xl">{item.icon}</span>
              </div>
              <p className="text-blue-200 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float-3d {
          0%, 100% {
            transform: translateY(0px) translateZ(0px) rotateY(0deg);
          }
          50% {
            transform: translateY(-30px) translateZ(20px) rotateY(10deg);
          }
        }

        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.8;
          }
        }

        @keyframes grid-move {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(50px);
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.5) rotate(-10deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.1);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.15;
          }
          50% {
            opacity: 0.25;
          }
        }

        .animate-float-3d {
          animation: float-3d 6s ease-in-out infinite;
        }

        .animate-scale-in {
          animation: scale-in 1s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}

export default IntroScreen;
