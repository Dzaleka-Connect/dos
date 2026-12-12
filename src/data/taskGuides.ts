export interface TaskGuide {
  slug: string;
  title: string;
  description: string;
  reviewed: string;
  tags: string[];
  steps: { title: string; text: string; href: string; label: string }[];
}

export const taskGuides: TaskGuide[] = [
  {
    slug: 'school', title: 'Ask about school enrolment', reviewed: '2026-12-12',
    description: 'Find a school and check places, documents and enrolment dates with the school.',
    tags: ['education', 'enroll', 'enrol', 'child', 'primary', 'secondary', 'school admission'],
    steps: [
      { title: 'Find a school for the right year group', text: 'Look for the school level your child needs. The directory also includes courses and training providers.', href: '/services?category=Education', label: 'Browse education services' },
      { title: 'Check who handles enrolment', text: 'Ask the school whether it has places and when to visit. Jesuit Refugee Service describes its work in pre-primary, primary and secondary education in Dzaleka.', href: 'https://jrs.net/en/country/malawi/', label: 'Read about JRS education in Malawi' },
      { title: 'Prepare for the visit', text: 'Ask which records to bring, what to do if a record is missing and whether there are costs. Confirm where to go and how the school will tell you its decision.', href: '/services/jrs-malawi', label: 'Find JRS Malawi contact details' },
    ],
  },
  {
    slug: 'healthcare', title: 'Find healthcare in Dzaleka', reviewed: '2026-12-12',
    description: 'Find the health centre and check what is available before a routine visit.',
    tags: ['clinic', 'hospital', 'medical', 'health care', 'doctor', 'health center'],
    steps: [
      { title: 'If you need urgent help', text: 'For urgent care, seek help in person immediately. This website cannot arrange treatment or dispatch help.', href: '/get-help-now', label: 'Find urgent help contacts' },
      { title: 'Find a service', text: 'Dzaleka Health Centre is inside the camp. UNHCR describes its role in the August 2024 Malawi fact sheet. That report does not establish today’s opening hours.', href: '/services/dzaleka-health-centre', label: 'View the health centre listing and source' },
      { title: 'Check arrangements for routine care', text: 'Ask the provider which day the service runs, whether you need an appointment or referral, what to bring and whether there are fees.', href: '/services?category=Health', label: 'Browse health services' },
    ],
  },
  {
    slug: 'scholarships', title: 'Apply for a scholarship', reviewed: '2026-12-12',
    description: 'Find funding for study and check the application instructions.',
    tags: ['education', 'scholarships', 'university', 'grants', 'student'],
    steps: [
      { title: 'Find a programme', text: 'Look for the level of study and subject you want. Check whether the programme accepts applicants living in Malawi.', href: 'https://services.unhcr.org/opportunities/', label: 'Search UNHCR scholarship opportunities' },
      { title: 'Check the current call for applications', text: 'Follow the link to the provider. Check the year, closing date, time zone, entry requirements and which expenses the award covers.', href: '/grants-and-programs', label: 'Browse grants and programmes' },
      { title: 'Apply through the provider', text: 'Use the application route in the current notice. Send only the requested documents and keep your submission receipt. If you have questions, use the contact in the notice.', href: '/services?category=Education', label: 'Find local education support' },
    ],
  },
  {
    slug: 'business', title: 'Plan a small business', reviewed: '2026-12-12',
    description: 'Work out costs and find advice before spending money or starting to trade.',
    tags: ['start a business', 'shop', 'market', 'entrepreneurship', 'trading'],
    steps: [
      { title: 'Describe what you want to sell', text: 'Write down who might buy it, where you would work and what equipment you would need. Use a worksheet to estimate costs and income.', href: '/tools-and-templates', label: 'Find planning worksheets' },
      { title: 'Check what you are allowed to do', text: 'Ask a qualified adviser about your circumstances, proposed location and any permissions you may need. A marketplace listing does not authorise trading.', href: '/rights-navigator/legal-aid-directory', label: 'Find legal advice' },
      { title: 'Find practical support', text: 'Ask about training, eligibility and costs before signing up. Check whether an offer involves a loan or a grant.', href: '/services?category=Entrepreneurship%20%26%20Business', label: 'Browse business services' },
    ],
  },
  {
    slug: 'list-a-service', title: 'List a community organisation', reviewed: '2026-12-12',
    description: 'Add or correct a public service listing. This does not legally register an organisation.',
    tags: ['register a service', 'service registration', 'organization', 'update listing'],
    steps: [
      { title: 'Check the directory', text: 'Search for the organisation by name and abbreviation. If it already appears, open the listing and choose “Suggest an update to this listing”.', href: '/services', label: 'Search the directory' },
      { title: 'Gather public details', text: 'Prepare the organisation name, what it offers, who can use it and a contact the organisation agrees to publish. Leave private case information out.', href: '/services/about', label: 'Read how listings are maintained' },
      { title: 'Send a new listing for review', text: 'Complete the registration form and check the contact details before submitting. Submission does not guarantee publication.', href: '/services/register', label: 'Register a service' },
    ],
  },
  {
    slug: 'visit', title: 'Prepare for a visit to Dzaleka', reviewed: '2026-12-12',
    description: 'Check arrangements with your host and respect residents’ privacy.',
    tags: ['travel', 'visitor', 'tour', 'photography'],
    steps: [
      { title: 'Contact your host or guide', text: 'Explain your reason for visiting. Check whether permission is needed and confirm dates, costs and the meeting point before travelling.', href: 'https://visit.dzaleka.com/plan-your-trip/', label: 'Plan your trip with Visit Dzaleka' },
      { title: 'Plan how to get there and back', text: 'Agree on transport and a return time. Save the meeting point and your host’s contact details for use without internet.', href: '/map', label: 'Explore the community map' },
      { title: 'Ask before taking photographs', text: 'Explain how you intend to use images or recordings. Respect anyone who declines. Check local restrictions with your host.', href: '/visit/guidelines', label: 'Read the visitor guidelines' },
    ],
  },
  {
    slug: 'protection', title: 'Get help with a protection concern', reviewed: '2026-12-12',
    description: 'Find help and choose where to report a concern without posting private details here.',
    tags: ['safety', 'abuse', 'report', 'rights', 'violence', 'misconduct', 'protection help'],
    steps: [
      { title: 'Find immediate help', text: 'If you are in immediate danger, seek emergency help as soon as it is safe. Website feedback and correction forms are not monitored for emergencies.', href: '/get-help-now', label: 'Find urgent help contacts' },
      { title: 'Choose a support contact', text: 'Use a contact you can reach safely. Ask how your information will be used and who can see it before sharing details.', href: 'https://www.unhcr.org/where-we-work/countries/malawi', label: 'Check UNHCR Malawi contacts' },
      { title: 'If the concern involves UNHCR personnel or contractors', text: 'UNHCR’s Inspector General’s Office accepts reports of possible misconduct by UNHCR staff and people or organisations under contract with UNHCR. Use its own reporting channels.', href: 'https://www.unhcr.org/report-misconduct', label: 'Read UNHCR’s misconduct reporting guidance' },
    ],
  },
];
