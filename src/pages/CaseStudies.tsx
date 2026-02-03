import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const CaseStudies: React.FC = () => {
  const navigate = useNavigate();
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  // Brand data with detailed information
  const brands = [
    {
      id: 'raycon',
      name: 'Raycon',
      logo: '/svg/Raycon Logo.webp',
      industry: 'Audio Technology',
      campaign: 'Sound for Every Side of You',
      description: 'Premium wireless earbuds for Gen Z and millennials',
      challenge: 'Compete against established audio giants while positioning Raycon as stylish, affordable, and creator-backed headphones.',
      solution: 'Partnered with lifestyle vloggers, fitness influencers, and tech reviewers to highlight durability, sound quality, and all-day use.',
      results: {
        impressions: '12.4M',
        engagement: '+67%',
        conversions: '5,870',
        roi: '110%'
      },
      tags: ['Tech', 'Lifestyle', 'YouTube', 'Instagram'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      id: 'displate',
      name: 'Displate',
      logo: '/svg/Displate.webp',
      industry: 'Art & Design',
      campaign: 'Walls That Speak',
      description: 'Premium metal posters for pop culture and gaming enthusiasts',
      challenge: 'Increase brand awareness in pop culture, anime, and gaming niches while driving global online sales.',
      solution: 'Teamed with gaming streamers, anime creators, and interior YouTubers to showcase personal wall setups.',
      results: {
        impressions: '9.7M',
        engagement: '+75%',
        conversions: '4,220',
        roi: '180%'
      },
      tags: ['Art', 'Gaming', 'Anime', 'YouTube'],
      color: 'from-red-500 to-orange-600'
    },
    {
      id: 'gaijin',
      name: 'Gaijin Entertainment',
      logo: '/svg/gaijin-entertainment-svgrepo-com.svg',
      industry: 'Gaming',
      campaign: 'Play Without Limits',
      description: 'Multi-platform gaming experiences including War Thunder',
      challenge: 'Expand global audience and deepen engagement with core PC and console players.',
      solution: 'Collaborations with gaming YouTubers, military history creators, and Twitch streamers.',
      results: {
        impressions: '14.3M',
        engagement: '+63%',
        conversions: '6,540',
        roi: '120%'
      },
      tags: ['Gaming', 'PC', 'Console', 'Twitch'],
      color: 'from-green-500 to-teal-600'
    },
    {
      id: 'skillshare',
      name: 'Skillshare',
      logo: '/svg/skillshare.webp',
      industry: 'Education',
      campaign: 'Create Without Limits',
      description: 'Online learning platform for creative and entrepreneurial skills',
      challenge: 'Increase trial sign-ups by positioning Skillshare as the go-to learning platform.',
      solution: 'Collaborated with design YouTubers, productivity influencers, and self-improvement podcasters.',
      results: {
        impressions: '11.8M',
        engagement: '+55%',
        conversions: '5,310',
        roi: '100%'
      },
      tags: ['Education', 'Creativity', 'Podcasts'],
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 'nike',
      name: 'Nike',
      logo: '/svg/nike-4-logo-svgrepo-com.svg',
      industry: 'Sportswear',
      campaign: 'Just Do It',
      description: 'Global athletic footwear and apparel brand',
      challenge: 'Maintain market leadership while engaging younger demographics through authentic storytelling.',
      solution: 'Partnered with elite athletes, fitness influencers, and lifestyle creators for authentic brand experiences.',
      results: {
        impressions: '28.5M',
        engagement: '+82%',
        conversions: '12,450',
        roi: '195%'
      },
      tags: ['Sports', 'Fitness', 'Lifestyle', 'Instagram'],
      color: 'from-gray-700 to-black'
    },
    {
      id: 'adidas',
      name: 'Adidas',
      logo: 'https://i.imgur.com/placeholder6.png',
      industry: 'Sportswear',
      campaign: 'Impossible is Nothing',
      description: 'Performance athletic wear and lifestyle products',
      challenge: 'Strengthen brand loyalty and drive sales through authentic creator partnerships.',
      solution: 'Collaborated with professional athletes, streetwear influencers, and fitness communities.',
      results: {
        impressions: '22.1M',
        engagement: '+71%',
        conversions: '9,230',
        roi: '165%'
      },
      tags: ['Sports', 'Streetwear', 'Fitness', 'TikTok'],
      color: 'from-black to-gray-800'
    },
    {
      id: 'spotify',
      name: 'Spotify',
      logo: '/svg/spotify-color-svgrepo-com.svg',
      industry: 'Music Streaming',
      campaign: 'Music for Everyone',
      description: 'Leading music and podcast streaming platform',
      challenge: 'Increase user acquisition and engagement across diverse music communities.',
      solution: 'Partnered with musicians, podcasters, and music influencers for exclusive content and playlists.',
      results: {
        impressions: '31.2M',
        engagement: '+78%',
        conversions: '15,670',
        roi: '210%'
      },
      tags: ['Music', 'Podcasts', 'Entertainment', 'TikTok'],
      color: 'from-green-400 to-green-600'
    },
    {
      id: 'netflix',
      name: 'Netflix',
      logo: '/svg/Netflix_2016_N_logo.webp',
      industry: 'Entertainment',
      campaign: 'Watch Everywhere',
      description: 'Global streaming service with original content',
      challenge: 'Drive subscriptions and engagement for new original series and movies.',
      solution: 'Teamed with entertainment influencers, binge-watch communities, and content creators.',
      results: {
        impressions: '35.8M',
        engagement: '+85%',
        conversions: '18,920',
        roi: '225%'
      },
      tags: ['Entertainment', 'TV', 'Movies', 'YouTube'],
      color: 'from-red-600 to-red-800'
    },
    {
      id: 'starbucks',
      name: 'Starbucks',
      logo: 'https://i.imgur.com/placeholder9.png',
      industry: 'Food & Beverage',
      campaign: 'Red Cup Season',
      description: 'Premium coffee and lifestyle brand',
      challenge: 'Create holiday excitement and drive seasonal sales through authentic experiences.',
      solution: 'Partnered with lifestyle influencers, coffee enthusiasts, and holiday content creators.',
      results: {
        impressions: '19.4M',
        engagement: '+69%',
        conversions: '8,540',
        roi: '145%'
      },
      tags: ['Food', 'Lifestyle', 'Holiday', 'Instagram'],
      color: 'from-green-600 to-green-800'
    },
    {
      id: 'apple',
      name: 'Apple',
      logo: 'https://i.imgur.com/placeholder10.png',
      industry: 'Technology',
      campaign: 'Think Different',
      description: 'Premium consumer electronics and software',
      challenge: 'Showcase product innovation and drive premium device sales.',
      solution: 'Collaborated with tech influencers, creative professionals, and lifestyle creators.',
      results: {
        impressions: '26.7M',
        engagement: '+74%',
        conversions: '11,230',
        roi: '185%'
      },
      tags: ['Tech', 'Innovation', 'Creativity', 'YouTube'],
      color: 'from-gray-300 to-gray-500'
    }
  ];

  // Carousel state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % brands.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, brands.length]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % brands.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + brands.length) % brands.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <motion.section
        className="relative py-20 px-8 text-center overflow-hidden"
        {...fadeInUp}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold text-red-500 mb-6 tracking-tight text-hero">
            ELITE BRANDS <span className="text-white">DESERVE</span> ELITE CREATORS
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            We connect premium brands with top-tier influencers to create authentic campaigns that dominate markets and drive explosive growth.
          </p>

          {/* Certified Metrics */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-8">
              <div className="text-4xl font-bold text-red-500 mb-2">500M+</div>
              <div className="text-gray-300">Total Views Generated</div>
            </div>
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-8">
              <div className="text-4xl font-bold text-red-500 mb-2">150+</div>
              <div className="text-gray-300">Elite Brands Served</div>
            </div>
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-8">
              <div className="text-4xl font-bold text-red-500 mb-2">95%</div>
              <div className="text-gray-300">Client Satisfaction Rate</div>
            </div>
          </div>

          {/* Dynamic Brand Carousel */}
          <div className="relative max-w-6xl mx-auto">
            <div className="overflow-hidden rounded-xl bg-gray-900/30 border border-red-500/20 p-8">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {brands.map((brand) => (
                  <div key={brand.id} className="w-full flex-shrink-0 px-4">
                    <div className="text-center">
                      {/* Brand Information */}
                      <h3 className="text-2xl font-bold text-white mb-2 font-display">{brand.name}</h3>
                      <p className="text-red-500 font-semibold mb-2 font-body">{brand.industry}</p>
                      <p className="text-gray-300 text-sm mb-4 max-w-md mx-auto font-body">{brand.description}</p>

                      {/* Campaign Title */}
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-4">
                        <p className="text-red-400 font-semibold text-sm mb-1 font-body">CAMPAIGN</p>
                        <p className="text-white font-bold font-display">{brand.campaign}</p>
                      </div>

                      {/* Key Results */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-black/50 rounded-lg p-3 border border-red-500/20">
                          <div className="text-xl font-bold text-red-500">{brand.results.impressions}</div>
                          <div className="text-xs text-gray-400">IMPRESSIONS</div>
                        </div>
                        <div className="bg-black/50 rounded-lg p-3 border border-red-500/20">
                          <div className="text-xl font-bold text-red-500">{brand.results.engagement}</div>
                          <div className="text-xs text-gray-400">ENGAGEMENT</div>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap justify-center gap-2 mb-6">
                        {brand.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded-full border border-red-500/30">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* View Case Study Button */}
                      <button
                        onClick={() => navigate(`/brand/${brand.id}`)}
                        className="bg-red-500 text-black px-6 py-3 rounded-full font-bold hover:bg-red-400 transition-colors duration-300"
                      >
                        VIEW CASE STUDY
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-red-500/20 hover:bg-red-500/40 text-white p-3 rounded-full transition-all duration-300 border border-red-500/30"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-red-500/20 hover:bg-red-500/40 text-white p-3 rounded-full transition-all duration-300 border border-red-500/30"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 space-x-2">
              {brands.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-red-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>

            {/* Auto-play Toggle */}
            <div className="flex justify-center mt-4">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="text-gray-400 hover:text-white transition-colors duration-300 text-sm flex items-center gap-2"
              >
                {isAutoPlaying ? (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Pause Auto-play
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l.707.707A1 1 0 0012.414 11H15m-3 7.5A9.5 9.5 0 1121.5 12 9.5 9.5 0 0112 2.5z" />
                    </svg>
                    Resume Auto-play
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Trusted By Section */}
     

      {/* How We Work Section */}
      <motion.section
        className="py-20 px-8"
        {...fadeInUp}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-red-500 mb-6 text-center font-display">HOW WE WORK</h2>
          <p className="text-xl text-gray-300 mb-16 text-center max-w-3xl mx-auto">
            Our proven process transforms brand visions into viral campaigns that dominate social media and drive measurable business growth.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-black">1</div>
              <h3 className="text-xl font-bold text-white mb-4 font-display">STRATEGY & BRIEF</h3>
              <p className="text-gray-300">We analyze your brand DNA, target audience, and campaign objectives to craft a winning strategy.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-black">2</div>
              <h3 className="text-xl font-bold text-white mb-4 font-display">CREATOR MATCHING</h3>
              <p className="text-gray-300">Our algorithm matches your brand with creators whose audience and style perfectly align with your goals.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-black">3</div>
              <h3 className="text-xl font-bold text-white mb-4 font-display">CONTENT CREATION</h3>
              <p className="text-gray-300">Creators develop authentic content that showcases your product in real-life scenarios that resonate.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-black">4</div>
              <h3 className="text-xl font-bold text-white mb-4 font-display">LAUNCH & OPTIMIZE</h3>
              <p className="text-gray-300">We coordinate multi-platform launches and continuously optimize for maximum reach and engagement.</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        className="py-20 px-8 bg-gray-900/30"
        {...fadeInUp}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-red-500 mb-6 text-center font-display">WHAT OUR CLIENTS SAY</h2>
          <p className="text-xl text-gray-300 mb-16 text-center max-w-3xl mx-auto">
            Don't just take our word for it. Here's what industry leaders say about working with Astruxe.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black/50 border border-red-500/20 rounded-lg p-8 hover:border-red-500/50 transition-all duration-300">
              <blockquote className="text-lg text-gray-300 mb-6 italic">
                "Astruxe transformed our brand visibility overnight. Their creator network delivered 300% more engagement than our previous campaigns."
              </blockquote>
              <div className="flex items-center">
                
                <div>
                  
                </div>
              </div>
            </div>

            <div className="bg-black/50 border border-red-500/20 rounded-lg p-8 hover:border-red-500/50 transition-all duration-300">
              <blockquote className="text-lg text-gray-300 mb-6 italic">
                "The ROI was incredible. We saw a 250% increase in sales within the first month. Astruxe knows how to connect brands with the right voices."
              </blockquote>
              <div className="flex items-center">
          
                <div>
              
                </div>
              </div>
            </div>

            <div className="bg-black/50 border border-red-500/20 rounded-lg p-8 hover:border-red-500/50 transition-all duration-300">
              <blockquote className="text-lg text-gray-300 mb-6 italic">
                "Professional, strategic, and results-driven. Astruxe delivered exactly what we needed to break into new markets."
              </blockquote>
              <div className="flex items-center">

                <div>
               
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* FAQs Section */}
      <motion.section
        className="py-20 px-8"
        {...fadeInUp}
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-red-500 mb-6 text-center font-display">FREQUENTLY ASKED QUESTIONS</h2>
          <p className="text-xl text-gray-300 mb-16 text-center">
            Everything you need to know about working with Astruxe.
          </p>

          <div className="space-y-8">
            <div className="border-b border-red-500/20 pb-8">
              <h3 className="text-xl font-bold text-white mb-4 font-display">How do you select creators for our brand?</h3>
              <p className="text-gray-300">We use advanced algorithms and human curation to match brands with creators whose audience demographics, engagement rates, and content style perfectly align with your campaign goals.</p>
            </div>

            <div className="border-b border-red-500/20 pb-8">
              <h3 className="text-xl font-bold text-white mb-4 font-display">What's your typical campaign timeline?</h3>
              <p className="text-gray-300">Most campaigns launch within 2-3 weeks of signing. We handle everything from creator matching to content approval to ensure a smooth, efficient process.</p>
            </div>

            <div className="border-b border-red-500/20 pb-8">
              <h3 className="text-xl font-bold text-white mb-4 font-display">How do you measure campaign success?</h3>
              <p className="text-gray-300">We track comprehensive metrics including reach, engagement, conversions, and ROI. You'll receive detailed reports with actionable insights throughout and after your campaign.</p>
            </div>

            <div className="border-b border-red-500/20 pb-8">
              <h3 className="text-xl font-bold text-white mb-4 font-display">What's your minimum campaign budget?</h3>
              <p className="text-gray-300">We work with budgets starting at $10,000 for targeted campaigns. Our scalable approach ensures you get maximum value regardless of your investment level.</p>
            </div>

            <div className="border-b border-red-500/20 pb-8">
              <h3 className="text-xl font-bold text-white mb-4 font-display">Do you work with international brands?</h3>
              <p className="text-gray-300">Absolutely. Our global creator network spans 50+ countries, allowing us to execute localized campaigns that resonate with international audiences.</p>
            </div>

            <div className="border-b border-red-500/20 pb-8">
              <h3 className="text-xl font-bold text-white mb-4 font-display">How do you ensure content authenticity?</h3>
              <p className="text-gray-300">We require all content to be authentic and compliant with FTC guidelines. Our creators disclose partnerships transparently, maintaining trust with their audiences.</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Contact Form Prompt Section */}
      <motion.section
        className="py-20 px-8 bg-red-900/10 border-t border-red-500/20"
        {...fadeInUp}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-red-500 mb-6 font-display">READY TO DOMINATE YOUR MARKET?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join 150+ elite brands that trust Astruxe to amplify their message and drive explosive growth. Let's create something extraordinary together.
          </p>

          <div className="bg-black/50 border border-red-500/30 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6">START YOUR CAMPAIGN</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-left text-gray-300 mb-2">Company Name</label>
                  <input type="text" className="w-full bg-gray-900 border border-red-500/30 rounded px-4 py-3 text-white focus:border-red-500 focus:outline-none" placeholder="[YOUR COMPANY]" />
                </div>
                <div>
                  <label className="block text-left text-gray-300 mb-2">Contact Name</label>
                  <input type="text" className="w-full bg-gray-900 border border-red-500/30 rounded px-4 py-3 text-white focus:border-red-500 focus:outline-none" placeholder="[YOUR NAME]" />
                </div>
              </div>
              <div>
                <label className="block text-left text-gray-300 mb-2">Email Address</label>
                <input type="email" className="w-full bg-gray-900 border border-red-500/30 rounded px-4 py-3 text-white focus:border-red-500 focus:outline-none" placeholder="[YOUR EMAIL]" />
              </div>
              <div>
                <label className="block text-left text-gray-300 mb-2">Campaign Budget Range</label>
                <select className="w-full bg-gray-900 border border-red-500/30 rounded px-4 py-3 text-white focus:border-red-500 focus:outline-none">
                  <option>$10K - $25K</option>
                  <option>$25K - $50K</option>
                  <option>$50K - $100K</option>
                  <option>$100K+</option>
                </select>
              </div>
              <div>
                <label className="block text-left text-gray-300 mb-2">Tell us about your campaign goals</label>
                <textarea rows={4} className="w-full bg-gray-900 border border-red-500/30 rounded px-4 py-3 text-white focus:border-red-500 focus:outline-none" placeholder="[DESCRIBE YOUR CAMPAIGN OBJECTIVES]"></textarea>
              </div>
              <button type="submit" className="w-full bg-red-500 text-black font-bold py-4 px-8 rounded-lg hover:bg-red-600 transition-colors duration-300 text-lg">
                LAUNCH CAMPAIGN
              </button>
            </form>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default CaseStudies;

