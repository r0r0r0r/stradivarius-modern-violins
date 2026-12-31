import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { FeaturedLuthier } from '../components/FeaturedLuthier';
import { TactileExperience } from '../components/TactileExperience';
import { SoundGallery } from '../components/SoundGallery';
import { Craftsmanship } from '../components/Craftsmanship';
import { TrialWorkflow } from '../components/TrialWorkflow';
import { Footer } from '../components/Footer';

export function HomePage() {
  return (
    <div className="bg-white pt-16">
      <Navbar />
      <Hero />
      <FeaturedLuthier />
      <TactileExperience />
      <SoundGallery />
      <Craftsmanship />
      <TrialWorkflow />
      <Footer />
    </div>
  );
}
