import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import KpiCards from '@/components/KpiCards';
import HomepageGoal from '@/components/HomepageGoal';
import HomepageStats from '@/components/HomepageStats';
import HomepageQuickActions from '@/components/HomepageQuickActions';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#05070E] to-[#0F192E] font-body relative overflow-hidden">
      <Navbar />
      <main className="space-y-12 pb-12">
        <Hero />
        <HomepageGoal />
        <HomepageStats />
        <HomepageQuickActions />
        <KpiCards />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
