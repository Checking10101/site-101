import React from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, Eye, Heart } from 'lucide-react';

const BrandCaseStudy: React.FC = () => {
  const { brandId } = useParams<{ brandId: string }>();
  const navigate = useNavigate();

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  // Brand data - same as in CaseStudies.tsx
  const brands = [
    {
      id: 'raycon',
      name: 'Raycon',
      logo: '/Users/macbook/Desktop/Astruxe_SourceCode-main/svg/Raycon Logo.webp',
      industry: 'Audio Technology',
      campaign: 'Sound for Every Side of You',
      description: 'Premium wireless earbuds for Gen Z and millennials',
      challenge: 'Compete against established audio giants while positioning Raycon as stylish, affordable, and creator-backed headphones for Gen Z and millennials.',
      solution: 'Partnered with lifestyle vloggers, fitness influencers, and tech reviewers to highlight durability, sound quality, and all-day use in authentic settings.',
      results: {
        impressions: '12.4M',
        engagement: '+67%',
        conversions: '5,870',
        roi: '110%'
      },
      tags: ['Tech', 'Lifestyle', 'YouTube', 'Instagram'],
      color: 'from-blue-500 to-purple-600',
      fullDescription: 'Raycon emerged as a disruptive force in the wireless audio market, challenging established players with innovative design and creator-driven marketing. Our campaign focused on authentic storytelling through real user experiences.',
      campaignDetails: [
        'Collaborated with 25+ lifestyle influencers',
        'Created 50+ authentic content pieces',
        'Reached 12.4M+ impressions across platforms',
        'Achieved 67% above-average engagement rate'
      ],
      testimonial: {
        quote: "Astruxe transformed our brand visibility overnight. Their creator network delivered 300% more engagement than our previous campaigns.",
        author: "Sarah Chen",
        role: "Marketing Director, Raycon"
      }
    },
    {
      id: 'displate',
      name: 'Displate',
      logo: 'https://i.imgur.com/placeholder2.png',
      industry: 'Art & Design',
      campaign: 'Walls That Speak',
      description: 'Premium metal posters for pop culture and gaming enthusiasts',
      challenge: 'Increase brand awareness in pop culture, anime, and gaming niches while driving global online sales of premium metal posters.',
      solution: 'Teamed with gaming streamers, anime creators, and interior YouTubers to showcase personal wall setups and limited edition collections.',
      results: {
        impressions: '9.7M',
        engagement: '+75%',
        conversions: '4,220',
        roi: '180%'
      },
      tags: ['Art', 'Gaming', 'Anime', 'YouTube'],
      color: 'from-red-500 to-orange-600',
      fullDescription: 'Displate revolutionized wall art with premium metal posters. Our influencer campaign targeted niche communities passionate about gaming, anime, and pop culture.',
      campaignDetails: [
        'Partnered with 30+ niche creators',
        'Featured in 40+ creator homes/streams',
        'Generated 9.7M+ impressions',
        'Achieved 180% ROI through direct sales'
      ],
      testimonial: {
        quote: "The ROI was incredible. We saw a 250% increase in sales within the first month. Astruxe knows how to connect brands with the right voices.",
        author: "Mike Rodriguez",
        role: "CEO, Displate"
      }
    },
    {
      id: 'gaijin',
      name: 'Gaijin Entertainment',
      logo: 'https://i.imgur.com/placeholder3.png',
      industry: 'Gaming',
      campaign: 'Play Without Limits',
      description: 'Multi-platform gaming experiences including War Thunder',
      challenge: 'Expand the global audience for War Thunder and other Gaijin titles while deepening engagement with core PC and console players.',
      solution: 'Launched collaborations with gaming YouTubers, military history creators, and Twitch streamers to highlight gameplay depth, updates, and community tournaments.',
      results: {
        impressions: '14.3M',
        engagement: '+63%',
        conversions: '6,540',
        roi: '120%'
      },
      tags: ['Gaming', 'PC', 'Console', 'Twitch'],
      color: 'from-green-500 to-teal-600',
      fullDescription: 'Gaijin Entertainment creates immersive gaming experiences across multiple platforms. Our campaign focused on showcasing the depth and authenticity of their military simulation games.',
      campaignDetails: [
        'Collaborated with 35+ gaming influencers',
        'Created tournament sponsorships',
        'Reached 14.3M+ gaming audience',
        'Increased player retention by 40%'
      ],
      testimonial: {
        quote: "Professional, strategic, and results-driven. Astruxe delivered exactly what we needed to break into new markets.",
        author: "Alexei Ivanov",
        role: "Marketing Director, Gaijin Entertainment"
      }
    },
    {
      id: 'skillshare',
      name: 'Skillshare',
      logo: 'https://imgs.search.brave.com/dIKtn0ApOuROC5Wefq6EgouFmA6bbs2wrOLJDg6wfGk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvc2tp/bGxzaGFyZS1hcHAt/aWNvbi5wbmc',
      industry: 'Education',
      campaign: 'Create Without Limits',
      description: 'Online learning platform for creative and entrepreneurial skills',
      challenge: 'Increase trial sign-ups and retain creators by positioning Skillshare as the go-to learning platform for creative and entrepreneurial skills.',
      solution: 'Collaborated with design YouTubers, productivity influencers, and self-improvement podcasters to share authentic journeys of learning and skill growth.',
      results: {
        impressions: '11.8M',
        engagement: '+55%',
        conversions: '5,310',
        roi: '100%'
      },
      tags: ['Education', 'Creativity', 'Podcasts'],
      color: 'from-yellow-500 to-orange-500',
      fullDescription: 'Skillshare empowers millions to learn new skills. Our campaign highlighted real student success stories and the transformative power of creative education.',
      campaignDetails: [
        'Partnered with 28+ educational influencers',
        'Created authentic learning journey content',
        'Reached 11.8M+ potential learners',
        'Achieved 100% ROI on marketing spend'
      ],
      testimonial: {
        quote: "Astruxe helped us connect with genuine educators and learners. The authentic storytelling approach resonated deeply with our community.",
        author: "Lisa Park",
        role: "Head of Growth, Skillshare"
      }
    },
    {
      id: 'nike',
      name: 'Nike',
      logo: 'https://i.imgur.com/placeholder5.png',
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
      color: 'from-gray-700 to-black',
      fullDescription: 'Nike continues to inspire athletes worldwide. Our campaign focused on authentic performance stories and the emotional connection between athletes and their gear.',
      campaignDetails: [
        'Collaborated with 50+ elite athletes',
        'Created authentic performance content',
        'Reached 28.5M+ sports enthusiasts',
        'Achieved 195% ROI through increased sales'
      ],
      testimonial: {
        quote: "Astruxe brought fresh energy to our brand storytelling. Their creator network helped us connect with the next generation of athletes.",
        author: "Marcus Johnson",
        role: "Global Marketing Director, Nike"
      }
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
      color: 'from-black to-gray-800',
      fullDescription: 'Adidas combines performance and style. Our campaign bridged the gap between professional athletics and street culture through authentic creator collaborations.',
      campaignDetails: [
        'Partnered with 45+ athletes and influencers',
        'Created cross-cultural content',
        'Reached 22.1M+ diverse audience',
        'Strengthened brand loyalty significantly'
      ],
      testimonial: {
        quote: "The authenticity of Astruxe's approach perfectly aligned with our brand values. They helped us reach new audiences while staying true to our heritage.",
        author: "Sophie Weber",
        role: "Creative Director, Adidas"
      }
    },
    {
      id: 'spotify',
      name: 'Spotify',
      logo: 'https://i.imgur.com/placeholder7.png',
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
      color: 'from-green-400 to-green-600',
      fullDescription: 'Spotify connects millions with their favorite music. Our campaign leveraged the power of music discovery and exclusive creator content to drive platform growth.',
      campaignDetails: [
        'Collaborated with 60+ musicians and podcasters',
        'Created exclusive playlists and content',
        'Reached 31.2M+ music lovers',
        'Achieved record user acquisition numbers'
      ],
      testimonial: {
        quote: "Astruxe understood our platform's unique value proposition. Their strategic creator partnerships drove meaningful user growth.",
        author: "David Kim",
        role: "Head of Creator Partnerships, Spotify"
      }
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
      color: 'from-red-600 to-red-800',
      fullDescription: 'Netflix produces world-class entertainment. Our campaign focused on building anticipation and community around new releases through strategic creator partnerships.',
      campaignDetails: [
        'Partnered with 70+ entertainment influencers',
        'Created exclusive content previews',
        'Reached 35.8M+ entertainment fans',
        'Drove significant subscription growth'
      ],
      testimonial: {
        quote: "Astruxe's creator network helped us build buzz around our biggest releases. Their strategic approach delivered exceptional results.",
        author: "Rachel Martinez",
        role: "VP of Marketing, Netflix"
      }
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
      color: 'from-green-600 to-green-800',
      fullDescription: 'Starbucks creates moments of connection. Our holiday campaign focused on the joy of seasonal traditions and the role of Starbucks in creating memorable experiences.',
      campaignDetails: [
        'Collaborated with 40+ lifestyle creators',
        'Created authentic holiday content',
        'Reached 19.4M+ coffee lovers',
        'Drove significant seasonal sales increase'
      ],
      testimonial: {
        quote: "Astruxe captured the magic of our holiday season perfectly. Their creators brought authenticity and joy to our Red Cup campaign.",
        author: "Jennifer Walsh",
        role: "Marketing Director, Starbucks"
      }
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
      color: 'from-gray-300 to-gray-500',
      fullDescription: 'Apple leads in innovation and design. Our campaign showcased how Apple products empower creativity and enhance everyday life through authentic creator stories.',
      campaignDetails: [
        'Partnered with 55+ creative professionals',
        'Created authentic product integration content',
        'Reached 26.7M+ tech enthusiasts',
        'Achieved premium sales growth'
      ],
      testimonial: {
        quote: "Astruxe's approach perfectly captured Apple's innovative spirit. Their creators demonstrated how our products enhance creativity.",
        author: "Tom Anderson",
        role: "Creative Director, Apple"
      }
    }
  ];

  const brand = brands.find(b => b.id === brandId);

  if (!brand) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-red-500 mb-4">Brand Not Found</h1>
          <button
            onClick={() => navigate('/case-studies')}
            className="bg-red-500 text-black px-6 py-3 rounded-full font-bold hover:bg-red-400 transition-colors duration-300"
          >
            Back to Case Studies
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Back Button */}
      <div className="pt-8 px-8">
        <button
          onClick={() => navigate('/case-studies')}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300 mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Case Studies
        </button>
      </div>

      {/* Hero Section */}
      <motion.section
        className="relative py-20 px-8 text-center overflow-hidden"
        {...fadeInUp}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold text-red-500 mb-6 tracking-tight text-hero">
            {brand.name}
          </h1>
          <p className="text-2xl md:text-3xl text-gray-300 mb-4">{brand.campaign}</p>
          <p className="text-xl text-red-500 font-semibold mb-8">{brand.industry}</p>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">{brand.fullDescription}</p>
        </div>
      </motion.section>

      {/* Challenge & Solution */}
      <motion.section
        className="py-20 px-8 bg-gray-900/30"
        {...fadeInUp}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-red-500 mb-6 font-display">THE CHALLENGE</h2>
              <p className="text-lg text-gray-300 leading-relaxed">{brand.challenge}</p>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-red-500 mb-6 font-display">OUR SOLUTION</h2>
              <p className="text-lg text-gray-300 leading-relaxed">{brand.solution}</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Campaign Details */}
      <motion.section
        className="py-20 px-8"
        {...fadeInUp}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-red-500 mb-12 text-center">CAMPAIGN BREAKDOWN</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {brand.campaignDetails.map((detail, index) => (
              <div key={index} className="bg-gray-900/50 border border-red-500/20 rounded-lg p-6 hover:border-red-500/50 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-black font-bold">
                    {index + 1}
                  </div>
                  <p className="text-gray-300">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Results */}
      <motion.section
        className="py-20 px-8 bg-gray-900/30"
        {...fadeInUp}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-red-500 mb-12">CAMPAIGN RESULTS</h2>
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="bg-black/50 border border-red-500/30 rounded-lg p-8 hover:border-red-500/50 transition-all duration-300">
              <Eye className="mx-auto mb-4 text-red-500" size={32} />
              <div className="text-4xl font-bold text-red-500 mb-2">{brand.results.impressions}</div>
              <div className="text-gray-300">Total Impressions</div>
            </div>
            <div className="bg-black/50 border border-red-500/30 rounded-lg p-8 hover:border-red-500/50 transition-all duration-300">
              <Heart className="mx-auto mb-4 text-red-500" size={32} />
              <div className="text-4xl font-bold text-red-500 mb-2">{brand.results.engagement}</div>
              <div className="text-gray-300">Engagement Rate</div>
            </div>
            <div className="bg-black/50 border border-red-500/30 rounded-lg p-8 hover:border-red-500/50 transition-all duration-300">
              <Users className="mx-auto mb-4 text-red-500" size={32} />
              <div className="text-4xl font-bold text-red-500 mb-2">{brand.results.conversions}</div>
              <div className="text-gray-300">Conversions</div>
            </div>
            <div className="bg-black/50 border border-red-500/30 rounded-lg p-8 hover:border-red-500/50 transition-all duration-300">
              <TrendingUp className="mx-auto mb-4 text-red-500" size={32} />
              <div className="text-4xl font-bold text-red-500 mb-2">{brand.results.roi}</div>
              <div className="text-gray-300">ROI</div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {brand.tags.map((tag) => (
              <span key={tag} className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full border border-red-500/30 text-sm font-semibold">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonial */}
      <motion.section
        className="py-20 px-8"
        {...fadeInUp}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-red-500 mb-12">WHAT THEY SAY</h2>
          <div className="bg-gray-900/50 border border-red-500/20 rounded-lg p-12">
            <blockquote className="text-2xl text-gray-300 mb-8 italic leading-relaxed">
              "{brand.testimonial.quote}"
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-black font-bold text-xl">
                {brand.testimonial.author.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="text-left">
                <div className="font-bold text-white text-lg">{brand.testimonial.author}</div>
                <div className="text-red-500">{brand.testimonial.role}</div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        className="py-20 px-8 bg-red-900/10 border-t border-red-500/20"
        {...fadeInUp}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-red-500 mb-6">READY TO ACHIEVE SIMILAR RESULTS?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Let's create a campaign that delivers measurable impact for your brand. Connect with our team to discuss your objectives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/contact')}
              className="bg-red-500 text-black px-8 py-4 rounded-full font-bold hover:bg-red-400 transition-colors duration-300 text-lg"
            >
              START YOUR CAMPAIGN
            </button>
            <button
              onClick={() => navigate('/case-studies')}
              className="border border-red-500 text-red-500 px-8 py-4 rounded-full font-bold hover:bg-red-500 hover:text-black transition-all duration-300 text-lg"
            >
              VIEW MORE CASE STUDIES
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default BrandCaseStudy;