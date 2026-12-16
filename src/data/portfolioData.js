const projectImageFiles = import.meta.glob('../assets/project/*.png', {
  eager: true,
  import: 'default'
});

export const projects = [
  {
    title: 'Imena Moves Kidz',
    category: "Children's Activities",
    image: '../assets/project/imenamove.png',
    url: 'https://imena-moves-kidz.vercel.app/',
    description: 'A public-facing website for Imena Moves, introducing its children’s movement and activity offering. The experience helps families discover the organization and the programs and services it presents.',
    services: ['Website design and development', 'Program and service presentation', 'Responsive web experience']
  },
  {
    title: 'ABT Hub System',
    category: 'Organization Platform',
    image: '../assets/project/abthub.png',
    url: 'https://abt-hub-org.vercel.app/',
    description: 'A member-oriented digital platform for A Better Tomorrow Foundation. Its published site describes a shared workspace for managing organizational information and projects, following project progress, and tracking member finances.',
    services: ['Digital platform design and development', 'Project and member workflows', 'Progress and finance tracking interface']
  },
  {
    title: 'OneTopCoffee',
    category: 'Food & Beverage',
    image: '../assets/project/onetopcoffee.png',
    url: 'https://onetopcoffee.vercel.app/',
    description: 'A Kigali coffee brand website presenting a broad menu of coffee, iced drinks, milkshakes, juices, cookies, cakes, and combos. The site gives customers a branded place to explore the menu and access the business’s ordering and delivery experience.',
    services: ['Brand-led website design', 'Responsive web development', 'Menu and product presentation', 'Online ordering experience']
  },
  {
    title: 'A Better Tomorrow Foundation',
    category: 'Nonprofit & Community',
    image: '../assets/project/abtfoundation.png',
    url: 'https://a-better-tomorrow-foundation-org.vercel.app/',
    description: 'A foundation website communicating A Better Tomorrow’s work to restore hope for vulnerable street children and families in Rwanda. Its public description highlights counseling, social integration, sustainable projects, and opportunities to join its social-impact work.',
    services: ['Nonprofit website design and development', 'Mission and initiative storytelling', 'Community-support information']
  },
  {
    title: 'Buy & Get',
    category: 'E-commerce',
    image: '../assets/project/buy&get.png',
    url: 'https://buy-get-e-commerce.vercel.app/',
    description: 'An online electronics and accessories storefront for customers in Rwanda. The published site features product discovery across phones, laptops, tablets, and accessories, with a shopping experience built around browsing available items.',
    services: ['E-commerce website design and development', 'Product catalog presentation', 'Online shopping experience']
  },
  {
    title: 'UJ Shipping',
    category: 'Commerce · Live link mismatch',
    image: '../assets/project/shiping.png',
    url: 'https://uj-shipping-com.vercel.app/',
    description: 'The supplied live URL currently presents “U & J Shop,” a boutique fashion storefront featuring dresses, matching sets, and designer handbags. Its published description advertises delivery from Muhanga to Kigali and WhatsApp ordering. The live page does not present a shipping or logistics business, so this portfolio entry does not claim shipping functionality.',
    services: ['Storefront website design and development', 'Fashion product presentation', 'WhatsApp ordering experience'],
    liveSiteName: 'U & J Shop'
  },
  {
    title: 'Chivucha Investment',
    category: 'Inventory Management',
    image: '../assets/project/chivucha.png',
    url: 'https://chivucha-invest-ltd.vercel.app/',
    description: 'A business inventory-management platform for Chivucha Investment Ltd. Its published site describes tools for tracking stock and product movements, viewing warehouse value, and working with inventory reports in one workspace.',
    services: ['Business application design and development', 'Stock and product-movement workflows', 'Inventory reporting interface']
  },
  {
    title: 'A Better-T Solutions',
    category: 'Previous Company Project',
    image: '../assets/project/bettertsolution.png',
    url: 'https://a-better-t-solutions.vercel.app/',
    description: 'A previous company project supplied under the A Better-T Solutions name, presenting the former brand and its digital services. The current live deployment is titled “ByteFlow”; this card preserves the requested historical project name and does not present it as the current ByteFlow Ltd website.',
    services: ['Business website design and development', 'Digital-services presentation'],
    liveSiteName: 'ByteFlow (current page title)'
  },
  {
    title: 'LifeOS System',
    category: 'Productivity & Life Management',
    image: '../assets/project/lifeos.png',
    url: 'https://lifeostrack.vercel.app/',
    description: 'A personal life-management platform focused on planning, tracking, and reviewing everyday goals and progress. Its intended experience brings personal organization together with tools for building more consistent financial habits and discipline.',
    services: ['Product interface design', 'Life-management experience', 'Planning and tracking workflows']
  },
  {
    title: 'Nexus News Network',
    category: 'News & Publishing',
    image: '../assets/project/nexus.png',
    url: 'https://nexus-news-network.vercel.app/',
    description: 'A digital news and publishing platform for exploring current stories from Rwanda and around the world. The published site highlights latest news alongside topics including politics and entertainment, helping readers browse a range of news content.',
    services: ['News website design and development', 'Editorial content presentation', 'News-category browsing experience']
  }
].map((project) => ({
  ...project,
  image: projectImageFiles[project.image]
}));
