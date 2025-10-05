import { useEffect, useRef, useState } from 'react';

const AboutUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);
  const [animatedStats, setAnimatedStats] = useState({
    companies: 0,
    interviews: 0,
    prevention: 0,
    satisfaction: 0
  });

  useEffect(() => {
    setIsVisible(true);
    
    // Stats animation on scroll
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateStats();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    
    if (statsRef.current) {
      observer.observe(statsRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  const animateStats = () => {
    const duration = 2000; // ms
    const steps = 60;
    const interval = duration / steps;
    
    // Animate companies
    let step = 0;
    const companiesTimer = setInterval(() => {
      step += 1;
      setAnimatedStats(prev => ({
        ...prev,
        companies: Math.min(100, Math.floor((100 * step) / steps))
      }));
      if (step >= steps) clearInterval(companiesTimer);
    }, interval);
    
    // Animate interviews
    step = 0;
    const interviewsTimer = setInterval(() => {
      step += 1;
      setAnimatedStats(prev => ({
        ...prev,
        interviews: Math.min(50000, Math.floor((50000 * step) / steps))
      }));
      if (step >= steps) clearInterval(interviewsTimer);
    }, interval);
    
    // Animate prevention
    step = 0;
    const preventionTimer = setInterval(() => {
      step += 1;
      setAnimatedStats(prev => ({
        ...prev,
        prevention: Math.min(99.7, Number(((99.7 * step) / steps).toFixed(1)))
      }));
      if (step >= steps) clearInterval(preventionTimer);
    }, interval);
    
    // Animate satisfaction
    step = 0;
    const satisfactionTimer = setInterval(() => {
      step += 1;
      setAnimatedStats(prev => ({
        ...prev,
        satisfaction: Math.min(94, Math.floor((94 * step) / steps))
      }));
      if (step >= steps) clearInterval(satisfactionTimer);
    }, interval);
  };

  return (
    <div className="min-h-screen mt-35 bg-gradient-to-br from-gray-900 to-black text-white overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-emerald-700 opacity-30"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `pulse ${Math.random() * 5 + 5}s infinite alternate`
            }}
          />
        ))}
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} text-center mb-16`}>
          <h1 className=" mb-16 text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-600">
            About InterviewIQ
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            We're transforming the hiring process with cutting-edge technology that ensures fair, 
            transparent, and efficient interviews for candidates and companies alike.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Mission Card */}
          <div className={`transition-all duration-1000 delay-200 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-xl p-6 border border-emerald-800 shadow-lg`}>
            <div className="flex items-center mb-4">
              <div className="bg-emerald-600 p-2 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold">Our Mission</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              To revolutionize technical hiring by creating a platform that eliminates bias, prevents cheating, 
              and provides valuable feedback to both candidates and employers.
            </p>
          </div>
          
          {/* Anti-Cheating Card */}
          <div className={`transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-xl p-6 border border-emerald-800 shadow-lg`}>
            <div className="flex items-center mb-4">
              <div className="bg-emerald-600 p-2 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold">Advanced Proctoring</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Our AI-powered monitoring system detects suspicious behavior in real-time, ensuring assessment integrity 
              without being intrusive or creating unnecessary stress for candidates.
            </p>
          </div>
          
          {/* Feedback Card */}
          <div className={`transition-all duration-1000 delay-400 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-xl p-6 border border-emerald-800 shadow-lg`}>
            <div className="flex items-center mb-4">
              <div className="bg-emerald-600 p-2 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold">Detailed Feedback</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Candidates receive comprehensive performance analysis with actionable insights, while companies get 
              detailed evaluation reports to make informed hiring decisions.
            </p>
          </div>
          
          {/* Partnership Card */}
          <div className={`transition-all duration-1000 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-xl p-6 border border-emerald-800 shadow-lg`}>
            <div className="flex items-center mb-4">
              <div className="bg-emerald-600 p-2 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold">Industry Partnerships</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              We collaborate with over 100 leading tech companies to ensure our platform reflects real-world hiring 
              practices and provides the most relevant interview experience.
            </p>
          </div>
        </div>
        
        {/* Stats Section */}
        <div 
          ref={statsRef}
          className="mb-20 transition-all duration-1000 delay-700 transform"
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-emerald-400">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-xl p-4 border border-emerald-800">
              <div className="text-3xl font-bold text-emerald-400 mb-2">{animatedStats.companies}+</div>
              <div className="text-gray-400 text-sm">Company Partners</div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-xl p-4 border border-emerald-800">
              <div className="text-3xl font-bold text-emerald-400 mb-2">{animatedStats.interviews.toLocaleString()}+</div>
              <div className="text-gray-400 text-sm">Interviews Conducted</div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-xl p-4 border border-emerald-800">
              <div className="text-3xl font-bold text-emerald-400 mb-2">{animatedStats.prevention}%</div>
              <div className="text-gray-400 text-sm">Cheating Prevention Rate</div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-md rounded-xl p-4 border border-emerald-800">
              <div className="text-3xl font-bold text-emerald-400 mb-2">{animatedStats.satisfaction}%</div>
              <div className="text-gray-400 text-sm">Satisfaction Rate</div>
            </div>
          </div>
        </div>
        
        {/* CTA Section */}
        <div className={`transition-all duration-1000 delay-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} text-center`}>
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Hiring Process?</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Join hundreds of companies that trust our platform to conduct fair, efficient, and insightful interviews.
          </p>
          <button className="bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
            Get Started Today
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { opacity: 0.2; transform: scale(1); }
          100% { opacity: 0.4; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
};

export default AboutUs;