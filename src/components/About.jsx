export default function About() {
    return (
      <section className="w-full py-20 px-6 md:px-20 bg-gray-50 text-gray-800">
        <h2 className="text-4xl font-bold text-center mb-16" style={{ fontFamily: "'Courier New', monospace", letterSpacing: '0.3em' }}>
          About Me
        </h2>
        <div className="w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Left side - Contact Info */}
          <div className="space-y-6 text-base md:text-lg" style={{ fontFamily: "'Courier New', monospace" }}>
            <div className="flex flex-col sm:flex-row">
              <span className="font-bold sm:min-w-[140px] mb-1 sm:mb-0">Full Name:</span>
              <span className="text-gray-600">Janhvi Bhivgader</span>
            </div>
            <div className="flex flex-col sm:flex-row">
              <span className="font-bold sm:min-w-[140px] mb-1 sm:mb-0">Phone:</span>
              <span className="text-gray-600">+91 7499609228</span>
            </div>
            <div className="flex flex-col sm:flex-row">
              <span className="font-bold sm:min-w-[140px] mb-1 sm:mb-0">Email:</span>
              <span className="text-gray-600 break-all">janhvibhivgade@gmail.com</span>
            </div>
            <div className="flex flex-col sm:flex-row">
              <span className="font-bold sm:min-w-[140px] mb-1 sm:mb-0">Address:</span>
              <span className="text-gray-600">Nashik, Maharashtra</span>
            </div>
          </div>
  
          {/* Right side - Description */}
          <div className="space-y-6" style={{ fontFamily: "'Courier New', monospace" }}>
            <h3 className="text-xl md:text-2xl font-semibold mb-6">Hello There!</h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              I am a computer engineer, Full Stack developer who wants to be a part of the 
              research world to help me satiate my curiosity, to keep up with the ever-
              changing world and to fulfill my ambition.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              I like to take challanges and go all out, there were times when i failed. But 
              that doesn't stop me. I have learned a lot from my failures and I intend to 
              keep learning and doing whatever it takes to keep growing. I like competitive 
              coding and I take part in a lot of coding challanges on leetcode, codechef 
              and hackerrank. In my free time I like to do paintings and designing.
            </p>
            
            {/* Social Icons */}
            <div className="flex flex-wrap space-x-4 pt-4">
              <a href="#" className="bg-gray-700 text-white p-3 rounded hover:bg-gray-800 transition-colors">
                <svg className="w-5 h-5 md:w-6 md:h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="bg-gray-700 text-white p-3 rounded hover:bg-gray-800 transition-colors">
                <svg className="w-5 h-5 md:w-6 md:h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="bg-gray-700 text-white p-3 rounded hover:bg-gray-800 transition-colors">
                <svg className="w-5 h-5 md:w-6 md:h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="bg-gray-700 text-white p-3 rounded hover:bg-gray-800 transition-colors">
                <svg className="w-5 h-5 md:w-6 md:h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }