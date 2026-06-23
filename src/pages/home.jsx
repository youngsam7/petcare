import Navbar from '../components/layout/Navbar';
import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import EmergencyBanner from '../components/home/EmergencyBanner';
import Veterinarians from '../components/home/Veterinarians';
import Appointment from '../components/home/Appointment';
import Pricing from '../components/home/Pricing';
import Shop from '../components/home/Shop';
import Testimonials from '../components/home/Testimonials';
import HealthTips from '../components/home/HealthTips';
import Blog from '../components/home/Blog';
import MobileApp from '../components/home/MobileApp';
import Brands from '../components/home/Brands';
import Footer from '../components/layout/Footer';

function Home() {
	return (
		<>
			<Navbar />

			<main>
				<Hero />

				<Services />

				<EmergencyBanner />

				<Veterinarians />

				<Appointment />

				<Pricing />

				<Shop />

				<Testimonials />

				<HealthTips />

				<Blog />

				<MobileApp />

				<Brands />
			</main>

			<Footer />
		</>
	);
}

export default Home;
