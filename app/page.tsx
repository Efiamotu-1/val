'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // List of all images
  const images = [
    '/images/IMG_0125.PNG',
    '/images/IMG_5453.jpeg',
    '/images/IMG_5159.jpg',
    '/images/IMG_6981.jpg',
    '/images/IMG_7524.jpg',
    '/images/76450641785__FDC39A09-EE17-4A95-B4E4-82EC95DD89F4.jpg',
    '/images/IMG_1646.JPG',
    '/images/IMG_1647.JPG',
    '/images/IMG_1648.JPG',
  ];

  // List of all videos
  const videos = [
    '/videos/C53ECBBF-8B5A-426E-B956-9FD3E97E9F1A.MP4',
    '/videos/DDAFEAAA-DE80-45E2-8B08-AB5939CE89D6.MP4',
    '/videos/2CF1F9FF-C777-4CCE-95EE-F15B2C7D13F5.MOV',
    '/videos/32DA7F70-C61A-4722-8A0F-3D42E0933F04.MOV',
    '/videos/5CFE0AFE-83F6-40D7-954A-119E98CE63E0.MOV',
    '/videos/91067472-0382-4625-B233-17AA2F11CB2B.MOV',
    '/videos/9B5FAA59-D36A-4626-AAEF-28A143D70D87.MOV',
    '/videos/CFC8516C-7D25-40F5-B09C-C94B6282126C.MOV',
  ];

  // Auto-play slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    setIsVisible(true);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Handle video ended to move to next video
  const handleVideoEnded = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % videos.length);
  };

  // Autoplay video when in view
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(err => console.log('Autoplay prevented:', err));
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, [currentVideoIndex]);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/videos/C53ECBBF-8B5A-426E-B956-9FD3E97E9F1A.MP4" type="video/mp4" />
        </video>

        {/* Overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-br from-rose-pink/60 via-soft-pink/70 to-deep-rose/50"></div>

        {/* Floating Hearts Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-white/30 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                fontSize: `${Math.random() * 30 + 20}px`,
              }}
            >
              ♥
            </div>
          ))}
        </div>

        <div className={`relative z-20 text-center px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 text-white text-shadow drop-shadow-2xl">
            Happy Valentine's Day
          </h1>
          <p className="text-2xl md:text-3xl text-white mb-8 font-serif italic drop-shadow-lg">
            Kaygee
            </p>
          <div className="w-16 h-1 bg-white mx-auto rounded-full shadow-lg"></div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
          <div className="text-white text-4xl drop-shadow-lg">↓</div>
        </div>
      </section>

      {/* Opening Message Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-soft-pink/30 rounded-3xl p-12 shadow-xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-deep-rose mb-8 text-center">
              For You, Kaygee
            </h2>
            <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed">
              <p className="font-serif">
                I wanted to build something that captures how I feel about you. This Valentine's Day felt like the perfect moment to tell you what's been on my mind – how grateful I am for who you are and what you bring to my life.
              </p>
              <p className="font-serif">
                There's something beautiful about the way you show up for people. You prioritize others in ways that most won't, always ready to support those who matter to you. That generosity of spirit? It doesn't go unnoticed. It's one of the things that makes you unforgettable. Beyond that, you're just genuinely delightful – every conversation feels easy, every moment together feels natural. And can we talk about how you find humor in literally anything I say? That alone makes my day brighter.
              </p>
              <p className="text-center text-2xl text-rose-pink font-bold">
                You're incredible, Kaygee! ♥
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section - Slideshow */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-soft-pink/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-deep-rose mb-4 text-center">
            Captured Memories
          </h2>
          <p className="text-xl text-gray-600 mb-12 text-center font-serif italic">
            Moments that make my heart smile
          </p>
          
          {/* Main Slideshow Display */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              {images.map((img, index) => (
                <div
                  key={img}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Memory ${index + 1}`}
                    fill
                    className="object-contain"
                    priority={index === 0}
                  />
                </div>
              ))}
              
              {/* Slideshow Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentImageIndex
                        ? 'bg-white w-8'
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 font-serif italic">
              Every moment with you is worth capturing 💕
            </p>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-deep-rose mb-4 text-center">
            Special Moments in Motion
          </h2>
          <p className="text-xl text-gray-600 mb-12 text-center font-serif italic">
            Videos that makes me smile
          </p>

          {/* Video Slideshow */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ height: '700px' }}>
              {videos.map((vid, index) => (
                <div
                  key={vid}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentVideoIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <video
                    ref={index === currentVideoIndex ? videoRef : null}
                    controls
                    muted
                    playsInline
                    className="w-full h-full object-contain bg-gradient-to-br from-rose-pink/20 to-deep-rose/20"
                    preload="metadata"
                    onEnded={handleVideoEnded}
                    key={`video-${index}-${currentVideoIndex}`}
                  >
                    <source src={vid} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              ))}
              
              {/* Video Navigation Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
                {videos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentVideoIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentVideoIndex
                        ? 'bg-white w-8'
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                    aria-label={`Go to video ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 font-serif italic">
              Your special moments, captured forever 💕
            </p>
          </div>
        </div>
      </section>

      {/* Message Cards Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-soft-pink/20 to-rose-pink/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-deep-rose mb-12 text-center">
            What Makes You Special
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Message Card 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-serif font-bold text-rose-pink mb-4">
                Your Energy
              </h3>
              <p className="text-gray-700 leading-relaxed">
                You have this magnetic quality – whether you're being playful and silly, refreshingly honest, wildly enthusiastic, or adding flair to everything you do. You're vibrantly alive in a way that pulls people in. Don't ever dim that light.
              </p>
            </div>

            {/* Message Card 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-5xl mb-4">💫</div>
              <h3 className="text-2xl font-serif font-bold text-rose-pink mb-4">
                Your Heart
              </h3>
              <p className="text-gray-700 leading-relaxed">
                The way you care for the people in your life is remarkable. You show up, you sacrifice, you extend yourself beyond what's expected. That selflessness makes a lasting impression on everyone fortunate enough to know you. It certainly has on me.
              </p>
            </div>

            {/* Message Card 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="text-2xl font-serif font-bold text-rose-pink mb-4">
                Your Mind
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Talking to you never feels forced. You're quick-witted, thoughtful, and our exchanges have this natural flow that's rare to find. Your humor, your insights, and yes – even that hilariously questionable British accent you attempt – it all just works perfectly.
              </p>
            </div>

            {/* Message Card 4 */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-5xl mb-4">💝</div>
              <h3 className="text-2xl font-serif font-bold text-rose-pink mb-4">
                Your Impact
              </h3>
              <p className="text-gray-700 leading-relaxed">
                You have this way of making ordinary moments feel significant. Your presence – whether in person or through a screen – brings a warmth that's hard to describe but impossible to ignore. You make people feel seen, valued, and appreciated, and that's a rare gift.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Message Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-rose-pink/40 via-deep-rose/30 to-soft-pink/40">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl">
            <div className="text-7xl mb-6">💕</div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-deep-rose mb-8">
              Here's to You, Kaygee
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-serif mb-8">
              This day is yours to own. You deserve recognition for being exactly who you are – someone extraordinary who deserves to be celebrated, not just today but always. Thank you for being such a wonderful presence in my life. Stay playful, stay honest, stay enthusiastic, stay dramatic, stay vibrant. All of these pieces make up the incredible person you are.
            </p>
            <p className="text-2xl md:text-3xl font-serif font-bold gradient-text mb-4">
              You're exceptional, Kaygee, and I'm grateful to know you!
            </p>
            <div className="flex justify-center gap-2 text-4xl">
              <span className="animate-float" style={{ animationDelay: '0s' }}>💖</span>
              <span className="animate-float" style={{ animationDelay: '0.3s' }}>✨</span>
              <span className="animate-float" style={{ animationDelay: '0.6s' }}>🌹</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-deep-rose text-white text-center">
        <p className="font-serif text-lg">
          Made with ♥ on Valentine's Day 2026
        </p>
        <p className="text-sm mt-2 opacity-80">
          Crafted especially for Kaygee – someone exceptional
        </p>
      </footer>
    </main>
  );
}
