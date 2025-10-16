export default function Resume() {
    return (
      <section className="w-full py-12 md:py-20 px-4 md:px-8 lg:px-20 bg-white text-gray-800 overflow-hidden">
        <h2 
          className="text-3xl md:text-4xl font-bold text-center mb-16" 
          style={{ fontFamily: "'Courier New', monospace", letterSpacing: '0.2em' }}
        >
          My Resume
        </h2>
  
        <div className="max-w-4xl mx-auto">
          {/* Work Experience Section */}
          <div className="mb-16">
            <div className="flex justify-center mb-12">
              <span 
                className="bg-gray-200 px-6 py-2 text-sm font-bold tracking-widest"
                style={{ fontFamily: "'Courier New', monospace" }}
              >
                WORK EXPERIENCE
              </span>
            </div>
  
            {/* Timeline */}
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gray-300 h-full"></div>
  
              {/* Software Developer */}
              <div className="mb-16 flex items-start">
                <div className="w-1/2 pr-8 text-right">
                  <h3 
                    className="text-xl md:text-2xl font-semibold mb-2"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    Frontend Developer
                  </h3>
                  <p 
                    className="text-gray-400 text-sm mb-4"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    VG Softwares, Kolhapur - 2024 - 2025
                  </p>
                  <p 
                    className="text-gray-600 text-sm leading-relaxed"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                   Collaborated with the design and backend teams to develop responsive, user-friendly web interfaces. Integrated APIs for dynamic content rendering and improved user interactivity. Worked with Git/GitHub for version control and participated in code reviews to maintain code quality               

                  </p>
                </div>
                
                {/* Orange Circle */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="w-10 h-10 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
                </div>
                
                <div className="w-1/2 pl-8"></div>
              </div>
  
              {/* Trainee/Intern */}
              <div className="flex items-start">
                <div className="w-1/2 pr-8"></div>
                
                {/* Orange Circle */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="w-10 h-10 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
                </div>
                
                <div className="w-1/2 pl-8 text-left">
                  <h3 
                    className="text-xl md:text-2xl font-semibold mb-2"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    CPA Aspirant
                  </ h3>
                  <p 
                    className="text-gray-400 text-sm mb-4"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    Suma Soft Pvt. Ltd, Nashik - 2023 
                  </p>
                  <p 
                    className="text-gray-600 text-sm leading-relaxed"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
Assisted with financial data entry and compliance document management.
Supported CPA professionals in organizing tax files and client records </p>
                </div>
              </div>
            </div>
          </div>
  
          {/* Education Section */}
          <div className="mt-20">
            <div className="flex justify-center mb-12">
              <span 
                className="bg-gray-200 px-6 py-2 text-sm font-bold tracking-widest"
                style={{ fontFamily: "'Courier New', monospace" }}
              >
                EDUCATION
              </span>
            </div>
  
            {/* Timeline */}
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gray-300 h-full"></div>
  
              {/* Masters Degree */}
              <div className="mb-16 flex items-start">
                <div className="w-1/2 pr-8"></div>
                
                {/* Orange Circle */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="w-10 h-10 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
                </div>
                
                <div className="w-1/2 pl-8 text-left">
                  <h3 
                    className="text-xl md:text-2xl font-semibold mb-2"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    Bachelors Degree
                  </h3>
                  <p 
                    className="text-gray-400 text-sm mb-4"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    Dr. D. Y. Patil Pratisthans College of Engineering, Kolhapur- 2023 - 2026
                  </p>
                  <p 
                    className="text-gray-600 text-sm leading-relaxed mb-3"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    Bachelors in Computer Science Engineering, with specialization in Data Science.
                  </p>
                  <p 
                    className="text-gray-600 text-sm leading-relaxed"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    <span className="font-semibold">Advanced Coursework:</span> AI, Machine Learning,Cloud Technologies, Design Patterns, Big Data, Distributed Systems and Mobile Application Development.
                  </p>
                </div>
              </div>
  
              {/* Bachelors Degree */}
              <div className="mb-16 flex items-start">
                <div className="w-1/2 pr-8 text-right">
                  <h3 
                    className="text-xl md:text-2xl font-semibold mb-2"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    Diploma
                  </h3>
                  <p 
                    className="text-gray-400 text-sm mb-4"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    K K Wagh Polytechnic, Nashik - 2020 - 2023
                  </p>
                  <p 
                    className="text-gray-600 text-sm leading-relaxed mb-3"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    Diploma in Information Technology
                  </p>
                  <p 
                    className="text-gray-600 text-sm leading-relaxed"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    <span className="font-semibold">Core Subjects:</span> Artificial Intelligence, Data Structures and Algorithms, System Programming, Computer Architecture and peripherals, Principle of Compiler Design, Computer Networks, Operating Systems, Mobile Computing, Information Theory and Coding, Advanced Microprocessors, Internet and Web Development, Computer Graphics
                  </p>
                </div>
                
                {/* Orange Circle */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="w-10 h-10 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
                </div>
                
                <div className="w-1/2 pl-8"></div>
              </div>
  
              {/* High School */}
              <div className="flex items-start">
                <div className="w-1/2 pr-8"></div>
                
                {/* Orange Circle */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="w-10 h-10 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
                </div>
                
                <div className="w-1/2 pl-8 text-left">
                  <h3 
                    className="text-xl md:text-2xl font-semibold mb-2"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    High School
                  </h3>
                  <p 
                    className="text-gray-400 text-sm mb-4"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    Deolali High School - 2009- 2019
                  </p>
                  <p 
                    className="text-gray-600 text-sm leading-relaxed"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    High school valedictorian. And was in my school's Volleyball team, which helped me understand the core values of being a team player.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        {/* Scroll to top button */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors shadow-lg z-50"
          aria-label="Scroll to top"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </section>
    );
  }