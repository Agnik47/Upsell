import React, { useState, useRef } from 'react';
import { assets } from '../assets/assets';

const Hero = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleCloseVideo = () => {
    setIsVideoPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <>
      {/* Video Modal */}
      {isVideoPlaying && (
        <div className="fixed inset-0  bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative w-full  max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl">
            <button
              onClick={handleCloseVideo}
              className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200 shadow-lg"
            >
              <i className="ri-close-line text-xl text-gray-800"></i>
            </button>
            <video
              ref={videoRef}
              controls
              className="w-full h-auto max-h-[80vh]"
              poster={assets.ThumbNail || "/default-thumbnail.jpg"}
            >
              <source src={assets.HeroVdo || "/demo-video.mp4"} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-br  from-blue-50 via-white to-purple-50 px-16 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden min-h-screen">
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 -top-20 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute -right-20 top-1/2 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
          <div className="absolute left-1/2 -bottom-20 w-64 h-64 bg-pink-200/15 rounded-full blur-2xl animate-pulse-slow animation-delay-4000"></div>
        </div>

        {/* Left Content */}
        <div className="flex-1 max-w-2xl relative z-10">
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <i className="ri-rocket-2-line"></i>
              AI-Powered Revenue Growth
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Boost Sales with{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Upsell AI
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
            Transform your Shopify store with intelligent AI that delivers personalized product recommendations, 
            increasing average order value and maximizing revenue—completely automatically.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button 
              onClick={() => window.location.href = '#get-started'}
              className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3"
            >
              <span>Get Started Free</span>
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform duration-200"></i>
            </button>
            
            <button 
              onClick={handlePlayVideo}
              className="group bg-white border-2 border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 px-8 py-4 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-3"
            >
              <i className="ri-play-circle-fill text-2xl text-blue-600 group-hover:scale-110 transition-transform duration-200"></i>
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            {[
              { icon: 'ri-brain-line', color: 'text-blue-600', text: 'AI-Powered Upsells' },
              { icon: 'ri-plug-line', color: 'text-purple-500', text: 'Easy Integration' },
              { icon: 'ri-line-chart-line', color: 'text-green-500', text: 'Proven Revenue Growth' }
            ].map((feature, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-white/80 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <i className={`${feature.icon} ${feature.color} text-2xl`} />
                <span className="font-medium text-gray-700">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Visual - Dashboard Preview */}
        <div className="flex-1 flex justify-center relative z-10">
          <div className="relative group">
            {/* Main Dashboard Card */}
            <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/60 overflow-hidden transform transition-transform duration-500 w-[350px] md:w-[420px]">
              {/* Image with fallback */}
              <div className="relative h-64 md:h-72  from-gray-100 to-gray-200 flex items-center justify-center">
                {assets.ThumbNail ? (
                  <img
                    src={assets.ThumbNail}
                    alt="Upsell AI dashboard mockup"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className={`${assets.ThumbNail ? 'hidden' : 'flex'} flex-col items-center justify-center text-gray-400 p-8`}>
                  <i className="ri-dashboard-line text-6xl mb-4"></i>
                  <p className="text-center text-sm">Dashboard Preview</p>
                </div>
                
                {/* Play Button Overlay */}
                <button 
                  onClick={handlePlayVideo}
                  className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-all duration-300"
                >
                  <div className="bg-white/90 hover:bg-white rounded-full p-4 shadow-2xl transform group-hover:scale-110 transition-all duration-300">
                    <i className="ri-play-fill text-blue-600 text-3xl"></i>
                  </div>
                </button>
              </div>

              {/* Card Footer */}
              <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-t border-white/60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {assets.upsell_ai_logo ? (
                      <img 
                        src={assets.upsell_ai_logo} 
                        alt="Upsell AI logo" 
                        className="h-8 w-auto"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'block';
                        }}
                      />
                    ) : null}
                    <i className="ri-ai-generic text-2xl text-blue-600 hidden"></i>
                    <span className="font-bold text-gray-800">Upsell AI</span>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 font-semibold rounded-full text-sm">
                    #UpsellAI
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-green-500 text-white px-3 py-2 rounded-xl shadow-lg transform rotate-6">
              <div className="flex items-center gap-1 text-sm font-semibold">
                <i className="ri-trending-up-line"></i>
                <span>+45% Revenue</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-purple-500 text-white px-3 py-2 rounded-xl shadow-lg transform -rotate-6">
              <div className="flex items-center gap-1 text-sm font-semibold">
                <i className="ri-user-smile-line"></i>
                <span>AI Powered</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;