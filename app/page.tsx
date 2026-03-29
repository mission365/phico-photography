import { Navbar } from '@/components/home/navbar';
import { Hero } from '@/components/home/hero';
import { TrustMissionVision } from '@/components/home/trust-mission-vision';
import { WhyChoose } from '@/components/home/why-choose';
import { BudgetCalculator } from '@/components/home/budget-calculator';
import { PhotosSection } from '@/components/home/photos-section';
import { FilmsSection } from '@/components/home/films-section';
import { PackagesSection } from '@/components/home/packages-section';
import { BookingForm } from '@/components/home/booking-form';
import { Footer } from '@/components/home/footer';
import { getHomeData } from '@/lib/data/queries';
export default async function HomePage() {
  const data = await getHomeData();
  return <main><Navbar /><Hero /><TrustMissionVision /><WhyChoose /><BudgetCalculator rules={data.pricingRules} /><PhotosSection items={data.gallery} /><FilmsSection items={data.films} /><PackagesSection items={data.packages} /><BookingForm packages={data.packages} /><Footer /></main>;
}
