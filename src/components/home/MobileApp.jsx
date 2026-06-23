function MobileApp() {
	return (
		<section className='py-20'>
			<div className='max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8'>
				<div
					className='
          bg-teal-50
          rounded-[32px]
          overflow-hidden
          '>
					<div
						className='
            grid
            lg:grid-cols-[1fr_450px]
            items-center
            '>
						<div className='p-8 md:p-12'>
							<span className='text-accent font-semibold'>
								Mobile Application
							</span>

							<h2
								className='
                mt-3
                text-4xl
                font-bold
                text-heading
                '>
								Download Our PetCare App
							</h2>

							<p className='mt-5 text-body max-w-lg'>
								Manage appointments, track health records, receive reminders and
								stay connected with your pet's care team.
							</p>

							<div className='flex flex-wrap gap-4 mt-8'>
								<img src='/app-store.png' alt='App Store' className='h-12' />

								<img src='/play-store.png' alt='Google Play' className='h-12' />
							</div>
						</div>

						<div>
							<img
								src='/mobile-app.png'
								alt='App'
								className='
                w-full
                max-w-[420px]
                mx-auto
                '
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default MobileApp;
