const mongoose = require('mongoose');
require('dotenv').config();

const Feature = require('./models/Feature');
const Service = require('./models/Service');
const Package = require('./models/Package');
const Location = require('./models/Location');
const Testimonial = require('./models/Testimonial');
const FAQ = require('./models/FAQ');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ar-consultancy')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err);
    process.exit(1);
  });

// Seed Data
const features = [
  {
    icon: 'Globe',
    emoji: '🌍',
    title: 'No Physical Presence Required',
    description: 'Set up your business remotely without needing to be physically present in UAE.',
    image: 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=800&h=600&fit=crop',
    gradient: 'from-blue-500 to-cyan-500',
    stats: '100% Remote',
    benefits: ['Video KYC Available', 'Digital Documentation', 'Online Processing'],
    order: 1,
    isActive: true
  },
  {
    icon: 'Users',
    emoji: '💼',
    title: '100% Control Of Your Business',
    description: 'Full ownership without needing a local partner in most sectors and free zones.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop',
    gradient: 'from-purple-500 to-pink-500',
    stats: '100% Ownership',
    benefits: ['No Local Sponsor', 'Full Control', 'Complete Authority'],
    order: 2,
    isActive: true
  },
  {
    icon: 'MapPin',
    emoji: '🌐',
    title: 'Access To Global Market',
    description: 'Strategic location connecting Europe, Asia, and Africa for international trade.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&h=600&fit=crop',
    gradient: 'from-green-500 to-emerald-500',
    stats: '3 Continents',
    benefits: ['Strategic Location', 'Trade Hub', 'Global Connectivity'],
    order: 3,
    isActive: true
  },
  {
    icon: 'Shield',
    emoji: '🔒',
    title: 'Complete Confidentiality',
    description: 'Strong legal protections for business and personal information with privacy assured.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop',
    gradient: 'from-orange-500 to-red-500',
    stats: '100% Secure',
    benefits: ['Data Protection', 'Legal Security', 'Privacy Laws'],
    order: 4,
    isActive: true
  },
  {
    icon: 'Zap',
    emoji: '⚡',
    title: 'Fast Company Setup',
    description: 'Quick and efficient business registration process in many free zones.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    gradient: 'from-yellow-500 to-amber-500',
    stats: '7 Days Setup',
    benefits: ['Quick Process', 'Fast Approval', 'Instant License'],
    order: 5,
    isActive: true
  },
  {
    icon: 'DollarSign',
    emoji: '💰',
    title: 'Business-Friendly Tax',
    description: 'No corporate or personal income taxes in most free zones with tax benefits.',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop',
    gradient: 'from-indigo-500 to-violet-500',
    stats: '0% Tax',
    benefits: ['No Income Tax', 'No VAT', 'Tax Exemptions'],
    order: 6,
    isActive: true
  }
];

const services = [
  {
    icon: 'Building2',
    emoji: '🏢',
    title: 'Business Setup',
    description: 'Complete company registration from documentation to final approval with expert guidance.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    gradient: 'from-blue-500 to-cyan-500',
    price: 'From AED 5,999',
    duration: '5-7 Days',
    features: ['Company Registration', 'Trade License', 'Share Certificates', 'MOA & AOA'],
    popular: false,
    order: 1,
    isActive: true
  },
  {
    icon: 'Award',
    emoji: '🏆',
    title: 'Golden Visa',
    description: 'Investor and freelancer visa applications with guaranteed approval and fast processing.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop',
    gradient: 'from-amber-500 to-yellow-500',
    price: 'From AED 8,999',
    duration: '10-15 Days',
    features: ['5/10 Year Visa', 'Family Sponsorship', 'Medical & Emirates ID', 'Residency Permit'],
    popular: true,
    order: 2,
    isActive: true
  },
  {
    icon: 'CreditCard',
    emoji: '💳',
    title: 'Bank Accounts',
    description: 'Corporate and personal bank account setup in UAE and international banks with ease.',
    image: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=800&h=600&fit=crop',
    gradient: 'from-green-500 to-emerald-500',
    price: 'From AED 2,999',
    duration: '3-5 Days',
    features: ['Corporate Account', 'Multi-Currency', 'Online Banking', 'Debit Cards'],
    popular: false,
    order: 3,
    isActive: true
  },
  {
    icon: 'FileText',
    emoji: '📋',
    title: 'License & Registration',
    description: 'All types of business licenses including free zone and mainland licenses with support.',
    image: 'https://images.unsplash.com/photo-1554224311-beee460c201f?w=800&h=600&fit=crop',
    gradient: 'from-purple-500 to-pink-500',
    price: 'From AED 4,999',
    duration: '4-6 Days',
    features: ['Trade License', 'Professional License', 'Industrial License', 'E-Commerce License'],
    popular: false,
    order: 4,
    isActive: true
  },
  {
    icon: 'BarChart3',
    emoji: '📊',
    title: 'Accounting & Auditing',
    description: 'Professional bookkeeping and annual audit services for compliance and financial management.',
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&h=600&fit=crop',
    gradient: 'from-orange-500 to-red-500',
    price: 'From AED 1,999/mo',
    duration: 'Ongoing',
    features: ['Bookkeeping', 'Financial Reports', 'Annual Audit', 'Tax Filing'],
    popular: false,
    order: 5,
    isActive: true
  },
  {
    icon: 'DollarSign',
    emoji: '💰',
    title: 'Tax Advisory',
    description: 'VAT registration, tax planning, and corporate tax advisory services for optimization.',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=600&fit=crop',
    gradient: 'from-indigo-500 to-violet-500',
    price: 'From AED 2,499',
    duration: '2-3 Days',
    features: ['VAT Registration', 'Tax Planning', 'Corporate Tax', 'Compliance'],
    popular: false,
    order: 6,
    isActive: true
  }
];

const packages = [
  {
    name: 'E-Commerce License',
    subtitle: 'Perfect for Online Businesses',
    price: '118,900',
    currency: 'INR',
    originalPrice: '150,000',
    discount: '21% OFF',
    popular: false,
    icon: 'Zap',
    gradient: 'from-blue-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop',
    features: [
      'Free Lease Agreement',
      'Free Digital Bank Account',
      'Upgrade to unlimited visas',
      '5 Media Activities',
      'Trade License',
      'Virtual Office Address',
      'Email Support'
    ],
    setupTime: '5-7 Days',
    support: 'Email Support',
    order: 1,
    isActive: true
  },
  {
    name: 'General Trading + E-Commerce',
    subtitle: 'Most Popular Choice',
    price: '268,000',
    currency: 'INR',
    originalPrice: '350,000',
    discount: '23% OFF',
    popular: true,
    icon: 'Star',
    gradient: 'from-amber-500 to-yellow-500',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
    features: [
      'Unlimited Co-Working Space',
      'Free Digital Bank Account',
      'One Free Investor Visa',
      'PDC After 180 Days',
      'Trade License',
      'Priority Support',
      'Business Consultation',
      'Document Management'
    ],
    setupTime: '3-5 Days',
    support: 'Priority Support',
    order: 2,
    isActive: true
  },
  {
    name: 'Premium Business Setup',
    subtitle: 'Complete Enterprise Solution',
    price: 'Custom',
    currency: '',
    originalPrice: null,
    discount: 'Best Value',
    popular: false,
    icon: 'Crown',
    gradient: 'from-purple-500 to-pink-500',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop',
    features: [
      'Customized Business Activity',
      'Multiple Licenses',
      'Dedicated Account Manager',
      'Full Visa Support',
      'Tax Planning',
      '24/7 Priority Support',
      'Lifetime Assistance',
      'Expansion Support'
    ],
    setupTime: '2-4 Days',
    support: '24/7 VIP Support',
    order: 3,
    isActive: true
  }
];

const locations = [
  {
    name: 'Business Bay',
    description: 'Premier business hub with modern infrastructure',
    coordinates: '25.1853,55.2708',
    features: ['Office Spaces', 'Free Zone', 'Banking'],
    color: '#0066CC',
    order: 1,
    isActive: true
  },
  {
    name: 'Downtown Dubai',
    description: 'Financial and commercial district',
    coordinates: '25.1972,55.2744',
    features: ['Financial Hub', 'Retail', 'Hotels'],
    color: '#00A8E8',
    order: 2,
    isActive: true
  },
  {
    name: 'DIFC',
    description: 'Dubai International Financial Centre',
    coordinates: '25.1971,55.2697',
    features: ['Financial Services', 'Offices', 'Regulations'],
    color: '#005FCC',
    order: 3,
    isActive: true
  },
  {
    name: 'Dubai Silicon Oasis',
    description: 'Tech and innovation hub',
    coordinates: '25.1503,55.3774',
    features: ['Tech Parks', 'IT Services', 'Startups'],
    color: '#0088FF',
    order: 4,
    isActive: true
  },
  {
    name: 'Jebel Ali Free Zone',
    description: 'Industrial and logistics hub',
    coordinates: '25.0547,55.1044',
    features: ['Industrial', 'Logistics', 'Manufacturing'],
    color: '#1E7FCC',
    order: 5,
    isActive: true
  },
  {
    name: 'Dubai Investment Park',
    description: 'Dedicated business development zone',
    coordinates: '25.1097,55.2353',
    features: ['Light Industry', 'Warehousing', 'Trading'],
    color: '#0055BB',
    order: 6,
    isActive: true
  }
];

const testimonials = [
  {
    name: 'Ahmed Al Mansoori',
    company: 'Tech Innovations LLC',
    position: 'CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces',
    rating: 5,
    testimonial: 'AR Consultancy made our business setup incredibly smooth. Their team handled everything professionally, and we were operational in just 5 days!',
    location: 'Dubai Silicon Oasis',
    order: 1,
    isActive: true,
    featured: true
  },
  {
    name: 'Sarah Johnson',
    company: 'Global Trading Co.',
    position: 'Founder',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces',
    rating: 5,
    testimonial: 'Excellent service from start to finish. The team was knowledgeable, responsive, and made the entire process hassle-free. Highly recommended!',
    location: 'Business Bay',
    order: 2,
    isActive: true,
    featured: true
  },
  {
    name: 'Rajesh Kumar',
    company: 'E-Commerce Solutions',
    position: 'Managing Director',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces',
    rating: 5,
    testimonial: 'Best decision we made was choosing AR Consultancy. They guided us through every step and helped us get the perfect package for our e-commerce business.',
    location: 'Dubai Investment Park',
    order: 3,
    isActive: true,
    featured: false
  }
];

const faqs = [
  {
    question: 'How long does it take to set up a business in UAE?',
    answer: 'The timeline varies depending on the type of business and location. Typically, it takes 3-7 days for free zone companies and 2-3 weeks for mainland companies. We handle all documentation to ensure the fastest possible setup.',
    category: 'Business Setup',
    order: 1,
    isActive: true
  },
  {
    question: 'Do I need to be physically present in UAE to start a business?',
    answer: 'No, you can set up your business remotely. We offer video KYC services and handle all documentation digitally. However, you may need to visit for bank account opening and visa processing.',
    category: 'Business Setup',
    order: 2,
    isActive: true
  },
  {
    question: 'What is the cost of setting up a business in UAE?',
    answer: 'Costs vary based on business activity, location, and license type. Our packages start from AED 5,999 for basic setups. We offer transparent pricing with no hidden fees.',
    category: 'General',
    order: 3,
    isActive: true
  },
  {
    question: 'Can I own 100% of my business in UAE?',
    answer: 'Yes! In free zones and certain mainland activities, you can have 100% ownership without needing a local sponsor. We help you choose the right structure for full ownership.',
    category: 'Business Setup',
    order: 4,
    isActive: true
  },
  {
    question: 'What is a Golden Visa and who is eligible?',
    answer: 'The Golden Visa is a long-term residency visa (5-10 years) for investors, entrepreneurs, and skilled professionals. Eligibility includes property investors, business owners with specific capital, and professionals in certain fields.',
    category: 'Visa',
    order: 5,
    isActive: true
  },
  {
    question: 'Do I need to pay corporate tax in UAE?',
    answer: 'UAE introduced a 9% corporate tax on profits exceeding AED 375,000 from June 2023. However, many free zones offer tax exemptions. We provide tax advisory services to optimize your tax structure.',
    category: 'Tax',
    order: 6,
    isActive: true
  }
];

// Seed function
async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Clear existing data
    await Feature.deleteMany({});
    await Service.deleteMany({});
    await Package.deleteMany({});
    await Location.deleteMany({});
    await Testimonial.deleteMany({});
    await FAQ.deleteMany({});
    console.log('✅ Cleared existing data\n');

    // Insert new data
    await Feature.insertMany(features);
    console.log(`✅ Inserted ${features.length} features`);

    await Service.insertMany(services);
    console.log(`✅ Inserted ${services.length} services`);

    await Package.insertMany(packages);
    console.log(`✅ Inserted ${packages.length} packages`);

    await Location.insertMany(locations);
    console.log(`✅ Inserted ${locations.length} locations`);

    await Testimonial.insertMany(testimonials);
    console.log(`✅ Inserted ${testimonials.length} testimonials`);

    await FAQ.insertMany(faqs);
    console.log(`✅ Inserted ${faqs.length} FAQs`);

    console.log('\n🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run seed
seedDatabase();
