export default function Skills() {
    const circularSkills = [
      { name: "ReactJS", percentage: 90, color: "#f97316" },
      { name: "Core Java", percentage: 85, color: "#f97316" },
      { name: "C", percentage: 75, color: "#f97316" },
      { name: "NodeJS", percentage: 80, color: "#f97316" },
      { name: "C++", percentage: 75, color: "#f97316" },
      { name: "MySQL", percentage: 70, color: "#f97316" },
      { name: "jQuery", percentage: 75, color: "#f97316" },
      { name: "mongoDB", percentage: 80, color: "#f97316" }
    ];
  
    const barSkills = [
      { name: "HTML5/CSS3", percentage: 90, color: "#3b82f6" },
      { name: "JavaScript (ES6+", percentage: 90, color: "#10b981" },
      { name: "Supabase", percentage: 85, color: "#ef4444" },
      { name: "System Design", percentage: 70, color: "#374151" },
      { name: "SDLC", percentage: 80, color: "#f97316" },
      { name: "Agile Methodology", percentage: 85, color: "#3b82f6" },
      { name: "Git", percentage: 85, color: "#a855f7" },
      { name: "Data Structures and Algorithms", percentage: 90, color: "#f97316" },
      { name: "REST API's", percentage: 70, color: "#10b981" }
    ];
  
    const CircularProgress = ({ percentage, color }) => {
      const radius = 45;
      const circumference = 2 * Math.PI * radius;
      const offset = circumference - (percentage / 100) * circumference;
  
      return (
        <svg className="w-32 h-32 transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
      );
    };
  
    return (
      <section className="w-full py-12 md:py-20 px-4 md:px-8 lg:px-20 bg-white text-gray-800 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 
            className="text-4xl md:text-5xl font-bold text-center mb-16"
            style={{ fontFamily: "'Courier New', monospace", letterSpacing: '0.1em' }}
          >
            Skills
          </h2>
  
          {/* Circular Skills */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-16">
            {circularSkills.map((skill, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="relative">
                  <CircularProgress percentage={skill.percentage} color={skill.color} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span 
                      className="text-sm md:text-base font-semibold text-gray-800"
                      style={{ fontFamily: "'Courier New', monospace" }}
                    >
                      {skill.name}
                    </span>
                    <span 
                      className="text-xs md:text-sm text-gray-600"
                      style={{ fontFamily: "'Courier New', monospace" }}
                    >
                      {skill.percentage}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
  
          {/* Bar Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {barSkills.map((skill, index) => (
              <div key={index} className="flex items-center">
                <div className="w-full">
                  <div className="flex justify-between mb-2">
                    <span 
                      className="text-sm md:text-base font-semibold text-gray-800"
                      style={{ fontFamily: "'Courier New', monospace" }}
                    >
                      {skill.name}
                    </span>
                    <span 
                      className="text-sm md:text-base text-gray-600"
                      style={{ fontFamily: "'Courier New', monospace" }}
                    >
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${skill.percentage}%`,
                        backgroundColor: skill.color
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }