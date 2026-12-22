/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ['assets.aceternity.com', 'flagcdn.com'],
  },
  async redirects() {
    return [
      // The restaurant project moved from the generic projects list to its own case study.
      { source: '/projects/1', destination: '/work/restaurant-ordering', permanent: true },
      // Removed project.
      { source: '/projects/6', destination: '/projects', permanent: true },
      // The portfolio is now the home page.
      { source: '/portfolio', destination: '/', permanent: true },
      // Old résumé file, replaced by the current CV.
      { source: '/Sahiru%201.2.1.pdf', destination: '/Sahiru-Wijesinghe-CV.pdf', permanent: true },
    ];
  },
  // output: 'export',
};

export default nextConfig;
