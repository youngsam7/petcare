import {
	FaStethoscope,
	FaSyringe,
	FaBone,
	FaCut,
	FaHospital,
	FaPaw,
} from 'react-icons/fa';

const services = [
	{
		icon: <FaStethoscope />,
		title: 'General Checkup',
		description: 'Comprehensive health assessments for your pets.',
	},
	{
		icon: <FaSyringe />,
		title: 'Vaccination',
		description: 'Protecting pets with safe and timely vaccines.',
	},
	{
		icon: <FaBone />,
		title: 'Nutrition Advice',
		description: 'Custom feeding plans for healthier lifestyles.',
	},
	{
		icon: <FaCut />,
		title: 'Grooming',
		description: 'Professional grooming services for all breeds.',
	},
	{
		icon: <FaHospital />,
		title: 'Surgery',
		description: 'Advanced surgical procedures with expert care.',
	},
	{
		icon: <FaPaw />,
		title: 'Pet Boarding',
		description: 'Safe and comfortable temporary accommodation.',
	},
];

function Services() {
	return (
		<section className='py-24'>
			<div className='max-w-[1320px] mx-auto px-5 lg:px-8'>
				{/* Section Heading */}

				<div className='text-center max-w-3xl mx-auto'>
					<p className='text-accent font-semibold'>Our Services</p>

					<h2
						className='
            mt-4
            text-4xl
            md:text-5xl
            font-extrabold
            text-heading
            '>
						Comprehensive Care For Your Pets
					</h2>

					<p className='mt-5 text-body'>
						Everything your pet needs under one roof, delivered by experienced
						veterinary professionals.
					</p>
				</div>

				{/* Services Grid */}

				<div
					className='
          mt-16
          grid
          sm:grid-cols-2
          lg:grid-cols-3
          gap-8
          '>
					{services.map((service, index) => (
						<article
							key={index}
							className='
              bg-white
              rounded-[28px]
              p-8
              shadow-card
              border
              border-border
              hover:-translate-y-2
              transition-all
              duration-300
              '>
							<div
								className='
                w-16
                h-16
                rounded-2xl
                bg-primary/10
                flex
                items-center
                justify-center
                text-primary
                text-2xl
                '>
								{service.icon}
							</div>

							<h3
								className='
                mt-6
                text-xl
                font-bold
                text-heading
                '>
								{service.title}
							</h3>

							<p className='mt-3 leading-relaxed'>{service.description}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

export default Services;
