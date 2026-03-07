import { useEffect, useState } from 'react';
import { BookOpen, Award, TrendingUp, Users } from 'lucide-react';

function WelcomeScreen({ studentName, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Show content after brief delay
    setTimeout(() => setShowContent(true), 300);

    // Progress animation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  const floatingIcons = [
    { Icon: BookOpen, delay: '0s', x: '10%', y: '20%' },
    { Icon: Award, delay: '0.5s', x: '80%', y: '30%' },
    { Icon: TrendingUp, delay: '1s', x: '15%', y: '70%' },
    { Icon: Users, delay: '1.5s', x: '85%', y: '65%' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
        {/* Animated Particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
                opacity: Math.random() * 0.5 + 0.3,
              }}
            />
          ))}
        </div>

        {/* Floating Icons */}
        {floatingIcons.map(({ Icon, delay, x, y }, index) => (
          <div
            key={index}
            className="absolute animate-float"
            style={{
              left: x,
              top: y,
              animationDelay: delay,
              animationDuration: '6s',
            }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-blue-400 blur-xl opacity-50 rounded-full" />
              <Icon className="w-12 h-12 text-blue-200 opacity-30 relative" />
            </div>
          </div>
        ))}

        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className={`relative z-10 flex flex-col items-center justify-center h-full transition-all duration-1000 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        {/* Logo */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 blur-2xl opacity-50 rounded-full animate-pulse" />
          <div className="relative w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-2xl transform hover:rotate-12 transition-transform duration-300">
            <span className="text-blue-900 font-bold text-4xl">CR</span>
          </div>
        </div>

        {/* Welcome Text */}
        <div className="text-center mb-12 px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
            Welcome Back{studentName ? `, ${studentName}` : ''}
          </h1>
          <p className="text-2xl text-blue-200 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            CR Reddy Polytechnic
          </p>
          <p className="text-xl text-blue-300 mt-2 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            Student Portal
          </p>
        </div>

        {/* Loading Bar */}
        <div className="w-80 max-w-md px-4">
          <div className="relative h-2 bg-blue-900 rounded-full overflow-hidden shadow-lg">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white opacity-30 animate-shimmer" />
            </div>
          </div>
          <p className="text-center text-blue-300 mt-4 text-sm">
            Loading your dashboard... {progress}%
          </p>
        </div>

        {/* Floating Stats Preview */}
        <div className="mt-16 grid grid-cols-3 gap-8 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          {[
            { label: 'Attendance', value: '...' },
            { label: 'Subjects', value: '...' },
            { label: 'Marks', value: '...' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 bg-white bg-opacity-10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white border-opacity-20">
                <span className="text-2xl font-bold text-white">{stat.value}</span>
              </div>
              <p className="text-blue-200 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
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

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}

export default WelcomeScreen;
