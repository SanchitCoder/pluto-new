export type BlogCardData = {
  id: string;
  image: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
};

/** Single source of truth for blog preview cards — used by the homepage carousel and the /blog index. */
export const BLOG_POSTS: BlogCardData[] = [
  {
    id: 'corporate-team-building-ideas-2027',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=70',
    title: 'New Year, Stronger Teams: 10 Corporate Team-Building Ideas for 2027',
    excerpt:
      'Ten team-building ideas for 2027, from outdoor challenges and cooking contests to desert outings and retreats, plus how to choose the right one for your company.',
    author: 'Corporate Team',
    date: 'Dec 29, 2026',
    category: 'MICE & Events',
  },
  {
    id: 'business-travel-2027-what-companies-should-prepare-for',
    image: '/corporate-travel-terminal.webp',
    title: 'Business Travel in 2027: What Companies Should Prepare For',
    excerpt:
      'Travel costs, practical policies, AI, employee safety, sustainability and choosing a travel partner: what companies should prepare for in business travel in 2027.',
    author: 'Corporate Team',
    date: 'Dec 29, 2026',
    category: 'Corporate Travel',
  },
  {
    id: 'pluto-travels-boutique-corporate-travel-agency-of-the-year-tdm-awards-2026',
    image: '/hero-corporate-travel-excellence.webp',
    title: 'Pluto Travels Named Boutique Corporate Travel Agency of the Year – United Arab Emirates at TDM Travel & Trade Excellence Awards 2026',
    excerpt:
      'Pluto Travels has been awarded Boutique Corporate Travel Agency of the Year – United Arab Emirates at the TDM Travel & Trade Excellence Awards 2026, presented by Travel Daily Media.',
    author: 'Corporate Team',
    date: 'Dec 29, 2026',
    category: 'Company News',
  },
  {
    id: '48-hour-escape-make-short-holiday-feel-longer',
    image: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=800&q=70',
    title: 'The 48-Hour Escape: How to Make a Short Holiday Feel Longer',
    excerpt:
      'How to get the most from a two-day break: choosing the right destination, flights and hotel, planning a relaxed itinerary, and short holiday ideas from Dubai.',
    author: 'Travel Team',
    date: 'Dec 29, 2026',
    category: 'Travel Tips',
  },
  {
    id: 'dubai-visa-vs-uae-visa-is-there-a-difference',
    image: '/visa-images/middle-east/uae.webp',
    title: 'Dubai Visa vs UAE Visa: Is There a Difference?',
    excerpt:
      'Is a Dubai visa different from a UAE visa? Learn how the terms relate, the types of UAE visas, validity vs duration of stay, single vs multiple entry, and what to check before you travel.',
    author: 'Travel Team',
    date: 'Sep 14, 2026',
    category: 'Visa & Travel',
  },
  {
    id: 'why-business-trips-more-expensive-2026-guide-uae-companies',
    image: '/Globla-business-solutiona.webp',
    title: 'Why Are Business Trips Becoming More Expensive in 2026? A Guide for UAE Companies',
    excerpt:
      'Why business travel costs are rising in 2026 — airfare, fuel, hotel rates and capacity — and how UAE companies can control spend with better policy, planning and reporting.',
    author: 'Corporate Team',
    date: 'Sep 12, 2026',
    category: 'Corporate Travel',
  },
  {
    id: 'how-to-choose-corporate-travel-agency-dubai-10-questions',
    image: '/business-analytics-suite.webp',
    title: 'How to Choose the Right Corporate Travel Agency in Dubai: 10 Questions to Ask',
    excerpt:
      'The 10 questions every UAE company should ask before signing with a corporate travel agency in Dubai — support, technology, cost control, reporting, and duty of care.',
    author: 'Corporate Team',
    date: 'Sep 11, 2026',
    category: 'Corporate Travel',
  },
  {
    id: 'schengen-visa-rejection-reasons-common-mistakes',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=70',
    title: 'Schengen Visa Rejection Reasons: 15 Common Mistakes and How to Avoid Them',
    excerpt:
      'The 15 most common reasons Schengen visa applications get refused — financial proof, unexplained deposits, weak itineraries, and insurance gaps — and how to avoid them.',
    author: 'Travel Team',
    date: 'Sep 10, 2026',
    category: 'Visa & Travel',
  },
  {
    id: 'best-eid-staycation-deals-uae-2026',
    image: '/eid-al-fitr-deals.gif',
    title: 'Best Eid Staycation Deals in the UAE',
    excerpt:
      'Top Eid staycation packages in the UAE for 2026 — Fujairah, Abu Dhabi, Dubai, and Ras Al Khaimah resorts with beach access, family perks, and great value.',
    author: 'Travel Team',
    date: 'Jun 5, 2026',
    category: 'Destinations',
  },
  {
    id: 'plan-unforgettable-luxury-celebrations-corporate-events-2026',
    image: '/mice-events-conference.webp',
    title: 'How to Plan Unforgettable Luxury Celebrations & Corporate Events in 2026',
    excerpt:
      'From milestone birthdays to corporate galas and incentive trips — how Pluto Travels & Pluto Events create luxury celebrations and MICE experiences in the UAE.',
    author: 'Corporate Team',
    date: 'Jun 5, 2026',
    category: 'MICE & Events',
  },
  {
    id: '7-common-travel-booking-mistakes-how-to-avoid',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=70',
    title: '7 Common Travel Booking Mistakes and How to Avoid Them',
    excerpt:
      'Avoid the seven booking mistakes that cause missed flights, visa issues, and extra costs — expert tips for stress-free travel from Dubai and the UAE.',
    author: 'Travel Team',
    date: 'Jun 5, 2026',
    category: 'Travel Tips',
  },
  {
    id: 'what-happens-if-you-miss-your-flight-travel-guide',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=70',
    title: 'What Happens If You Miss Your Flight? Complete Guide for Travelers',
    excerpt:
      'Missed your flight? Stay calm and act fast — rebooking options, ticket types, costs, insurance, and how to avoid missing flights from Dubai and the UAE.',
    author: 'Travel Team',
    date: 'Jun 5, 2026',
    category: 'Travel Tips',
  },
  {
    id: 'luxury-travel-trends-2026-experiences-over-hotel-stays',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=70',
    title: 'Luxury Travel Trends 2026: Why Experiences Are Replacing Traditional Hotel Stays',
    excerpt:
      'How luxury travel is shifting from five-star stays to curated experiences — personalization, private dining, yacht escapes, and what HNI travellers value in 2026.',
    author: 'Travel Team',
    date: 'Jun 5, 2026',
    category: 'Luxury Travel',
  },
  {
    id: 'how-to-find-cheap-flights-without-sacrificing-comfort',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=70',
    title: 'How to Find Cheap Flights Without Sacrificing Comfort: Proven Tips to Save Money on Airfare',
    excerpt:
      'Practical strategies to find affordable flights from the UAE without rough travel — timing, flexibility, smart search, hidden fees, and when expert help saves more.',
    author: 'Travel Team',
    date: 'Jun 5, 2026',
    category: 'Travel Tips',
  },
  {
    id: 'best-luxury-staycation-fujairah-48-hour-escape',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=70',
    title: 'Best Luxury Staycation in Fujairah: Your Perfect 48-Hour Escape',
    excerpt:
      'Discover Fujairah — the UAE\'s underrated luxury staycation. Beachfront resorts, mountain views, diving, wellness, and a complete 48-hour itinerary from Dubai.',
    author: 'Travel Team',
    date: 'Jun 5, 2026',
    category: 'Destinations',
  },
  {
    id: 'corporate-travel-policy-guide-uae-companies',
    image: '/corporate-travel-management.webp',
    title: 'Corporate Travel Policy Guide for UAE Companies (2026)',
    excerpt:
      'Build a corporate travel policy that controls spend, ensures duty of care, and keeps UAE teams compliant — approvals, budgets, booking rules, and best practices.',
    author: 'Corporate Team',
    date: 'Jun 5, 2026',
    category: 'Corporate Travel',
  },
  {
    id: 'mice-dubai-planners-guide-2026',
    image: '/mice-events-conference.webp',
    title: 'MICE in Dubai: A Planner\'s Guide (2026)',
    excerpt:
      'Plan successful MICE events in Dubai — venues, visas, incentives, logistics, and local regulations. A practical guide for corporate event teams.',
    author: 'Corporate Team',
    date: 'Jun 5, 2026',
    category: 'MICE & Events',
  },
  {
    id: 'best-time-plan-corporate-incentive-trips-uae',
    image: '/global-business-travel-package.webp',
    title: 'Best Time to Plan Corporate Incentive Trips from the UAE',
    excerpt:
      'When to book corporate incentive travel from the UAE — seasons, lead times, budgeting cycles, and destination tips for HR and event planners.',
    author: 'Corporate Team',
    date: 'Jun 5, 2026',
    category: 'Corporate Travel',
  },
  {
    id: 'why-uae-companies-switching-corporate-travel-management-2026',
    image: '/corporate-travel-management-card.webp',
    title: 'Why Companies in the UAE Are Switching to Corporate Travel Management in 2026',
    excerpt:
      'Discover why businesses in Dubai, Abu Dhabi, and across the UAE are moving from DIY booking to corporate travel management—to cut hidden costs, save time, and gain control over travel spend.',
    author: 'Corporate Team',
    date: 'May 18, 2026',
    category: 'Corporate Travel',
  },
  {
    id: 'top-european-destinations-schengen-visa-guide-pluto-travels',
    image: '/blog-european-schengen-destinations.webp',
    title:
      'Top European Destinations to Explore with a Schengen Visa – Your Ultimate Guide from Pluto Travels',
    excerpt:
      'UAE residents can explore multiple European countries on one trip with a Schengen visa. Discover Italy, Greece, Spain, Austria, and hidden gems—with holiday packages and visa help from Pluto Travels.',
    author: 'Travel Team',
    date: 'Apr 8, 2026',
    category: 'Visa & Travel',
  },
  {
    id: 'uae-resilience-in-action-navigating-regional-challenges',
    image: 'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?w=600&q=70',
    title: 'UAE Resilience in Action: How Government, Community, and Businesses Navigate Regional Challenges',
    excerpt:
      'How the UAE government, private sector, and community worked together to protect residents, support stranded travelers, and maintain national stability during regional uncertainty.',
    author: 'Corporate Team',
    date: 'Mar 2, 2026',
    category: 'Travel Insights',
  },
  {
    id: 'experiencing-ramadan-in-the-uae-customs-tips-travel-guide',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&q=70',
    title: 'Experiencing Ramadan in the UAE: Customs, Tips, and Travel Guide',
    excerpt:
      'A guide to Ramadan in the UAE—local customs, fasting etiquette, Iftar and Suhoor, dress codes, and practical tips for a respectful and enjoyable visit.',
    author: 'Travel Team',
    date: 'Mar 2, 2026',
    category: 'Travel Guide',
  },
  {
    id: 'top-visa-free-visa-on-arrival-destinations-uae-residents-2026',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=70',
    title: 'Top Visa Free and Visa on Arrival Destinations for UAE Residents in 2026',
    excerpt:
      'A guide for UAE residents on visa-free entry, visa on arrival, and e-visa options—Maldives, Georgia, Thailand, Sri Lanka, Oman, and more for easy travel in 2026.',
    author: 'Travel Team',
    date: 'Mar 2, 2026',
    category: 'Visa & Travel',
  },
  {
    id: 'ultimate-travel-guide-best-things-to-do-dubai-2026',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=70',
    title: 'Ultimate Travel Guide: Best Things to Do in Dubai in 2026',
    excerpt:
      'A comprehensive guide to Dubai’s top attractions, beaches, desert safaris, culture, shopping, dining, and events—everything you need to plan the perfect trip.',
    author: 'Travel Team',
    date: 'Mar 2, 2026',
    category: 'Destinations',
  },
  {
    id: 'eid-al-fitr-travel-top-destinations-2026',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=70',
    title: 'Eid Al Fitr Travel: Top Destinations to Explore in 2026',
    excerpt:
      'Discover the best destinations for Eid Al Fitr travel in 2026, from Azerbaijan and Georgia to Kenya and Russia, with cultural experiences and festive celebrations.',
    author: 'Travel Team',
    date: 'Jan 20, 2026',
    category: 'Destinations',
  },
  {
    id: '5-unique-corporate-team-building-ideas-that-actually-work',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&q=70',
    title: '5 Unique Corporate Team-Building Ideas That Actually Work',
    excerpt:
      'Discover proven corporate team-building ideas that go beyond routine activities, improve employee engagement, and create meaningful connections.',
    author: 'Corporate Team',
    date: 'Jan 18, 2026',
    category: 'Corporate Travel',
  },
  {
    id: 'best-affordable-travel-destinations-2026',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=70',
    title: 'Best Affordable Travel Destinations for 2026',
    excerpt: 'Discover budget-friendly international destinations that offer excellent value for money in 2026.',
    author: 'Travel Team',
    date: 'Jan 15, 2026',
    category: 'Destinations',
  },
  {
    id: 'corporate-travel-management-best-practices-2026-part1',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=70',
    title: 'Corporate Travel Management Best Practices for 2026 - Part 1',
    excerpt:
      'Essential strategies for optimizing corporate travel spend, improving employee satisfaction, and maintaining compliance.',
    author: 'Corporate Team',
    date: 'Jan 12, 2026',
    category: 'Corporate Travel',
  },
  {
    id: 'corporate-travel-management-best-practices-2026-part2',
    image: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=600&q=70',
    title: 'Corporate Travel Management Best Practices for 2026 - Part 2',
    excerpt:
      'Advanced strategies for 24/7 support, data-driven decisions, and sustainable corporate travel programs.',
    author: 'Corporate Team',
    date: 'Jan 10, 2026',
    category: 'Corporate Travel',
  },
];
