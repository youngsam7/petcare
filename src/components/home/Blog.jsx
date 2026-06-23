const posts = [
	{
		image: '/blog1.jpg',
		title: '10 Signs Your Pet Needs A Vet Visit',
	},
	{
		image: '/blog2.jpg',
		title: 'How To Keep Your Pet Healthy',
	},
	{
		image: '/blog3.jpg',
		title: 'Guide To Pet Nutrition Basics',
	},
];

function Blog() {
	return (
		<section className='py-20'>
			<div className='max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex items-center justify-between'>
					<div>
						<span className='text-accent font-semibold'>Latest Articles</span>

						<h2
							className='
              mt-3
              text-4xl
              font-bold
              text-heading
              '>
							From Our Blog
						</h2>
					</div>

					<button className='text-primary font-semibold'>
						View All Articles
					</button>
				</div>

				<div
					className='
          mt-12
          grid
          md:grid-cols-2
          xl:grid-cols-3
          gap-8
          '>
					{posts.map((post) => (
						<article
							key={post.title}
							className='
              bg-white
              rounded-[24px]
              overflow-hidden
              border
              border-border
              '>
							<img
								src={post.image}
								alt={post.title}
								className='
                w-full
                aspect-[16/10]
                object-cover
                '
							/>

							<div className='p-5'>
								<h3
									className='
                  font-semibold
                  text-heading
                  leading-relaxed
                  '>
									{post.title}
								</h3>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

export default Blog;
