// const plans = [
// 	{
// 		title: 'Basic Care',
// 		price: '$29',
// 		featured: false,
// 	},
// 	{
// 		title: 'Premium Care',
// 		price: '$59',
// 		featured: true,
// 	},
// 	{
// 		title: 'Ultimate Care',
// 		price: '$99',
// 		featured: false,
// 	},
// ];

// function Pricing() {
// 	return (
// 		<section className='py-24 bg-white'>
// 			<div className='max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8'>
// 				<div className='text-center'>
// 					<p className='text-accent font-semibold'>Pricing Plans</p>

// 					<h2
// 						className='
//             mt-4
//             text-[clamp(2rem,5vw,3.5rem)]
//             font-extrabold
//             text-heading
//             '>
// 						Wellness Plans
// 					</h2>
// 				</div>

// 				<div
// 					className='
//           mt-16
//           grid
//           md:grid-cols-2
//           xl:grid-cols-3
//           gap-8
//           '>
// 					{plans.map((plan) => (
// 						<div
// 							key={plan.title}
// 							className={`
//                 rounded-[30px]
//                 p-8
//                 bg-white
//                 shadow-card
//                 border

//                 ${
// 									plan.featured ? 'border-accent scale-[1.02]' : 'border-border'
// 								}
//               `}>
// 							<h3
// 								className='
//                 text-2xl
//                 font-bold
//                 text-heading
//                 '>
// 								{plan.title}
// 							</h3>

// 							<h4
// 								className='
//                 mt-6
//                 text-5xl
//                 font-extrabold
//                 text-primary
//                 '>
// 								{plan.price}
// 							</h4>

// 							<button
// 								className='
//                 mt-8
//                 w-full
//                 h-12
//                 rounded-full
//                 bg-primary
//                 text-white
//                 '>
// 								Choose Plan
// 							</button>
// 						</div>
// 					))}
// 				</div>
// 			</div>
// 		</section>
// 	);
// }

// export default Pricing;

import { FaCheck } from 'react-icons/fa';

const plans = [
	{
		title: 'Basic Care',
		price: '$19',
		features: [
			'1 Wellness Exam',
			'Core Vaccination',
			'Health Check',
			'Email Support',
		],
	},
	{
		title: 'Premium Care',
		price: '$39',
		featured: true,
		features: [
			'All Basic Benefits',
			'Dental Cleaning',
			'Blood Work',
			'Priority Support',
		],
	},
	{
		title: 'Complete Care',
		price: '$69',
		features: [
			'All Premium Benefits',
			'Advanced Diagnostics',
			'Yearly Bloodwork',
			'24/7 Support',
		],
	},
];

function Pricing() {
	return (
		<section className='py-20 bg-white'>
			<div className='max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='text-center'>
					<span className='text-accent font-semibold'>Wellness Care</span>

					<h2 className='mt-3 text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-heading'>
						Wellness Plans
					</h2>

					<div className='mt-6 inline-flex bg-slate-100 p-1 rounded-full'>
						<button className='px-6 py-2 rounded-full bg-primary text-white text-sm'>
							Monthly
						</button>

						<button className='px-6 py-2 text-sm'>Yearly</button>
					</div>
				</div>

				<div className='mt-14 grid md:grid-cols-2 xl:grid-cols-3 gap-8'>
					{plans.map((plan) => (
						<div
							key={plan.title}
							className={`
              rounded-[28px]
              p-8
              bg-white
              border
              transition-all text-center

              ${
								plan.featured
									? 'border-accent shadow-xl scale-[1.03]'
									: 'border-border shadow-card'
							}
            `}>
							<h3 className='text-xl font-bold text-heading'>{plan.title}</h3>

							<div className='mt-4'>
								<span className='text-5xl font-extrabold text-heading'>
									{plan.price}
								</span>

								<span className='text-body'>/month</span>
							</div>

							<div className='mt-8 space-y-4'>
								{plan.features.map((feature) => (
									<div key={feature} className='flex gap-3 items-start'>
										<FaCheck className='text-primary mt-1' />

										<span>{feature}</span>
									</div>
								))}
							</div>

							<button
								className='
                mt-8
                w-full
                h-12
                rounded-full
                bg-primary
                text-white
                font-semibold
                '>
								Choose Plan
							</button>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default Pricing;
