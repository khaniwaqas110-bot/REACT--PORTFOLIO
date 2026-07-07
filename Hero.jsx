import heroimg from '../assets/heropic.png'
function Hero() {
    return (
        <div id="home"className="min-h-screen flex justify-center items-center flex-col
         md:flex-row
 px-6 md:px-16 gap-10 pt-60 md:pt-10 ">
            <div className="text-white text-4xl mt-24 items-center w-full md:w-3/5">
                <div className="text-white text-2xl md:text-4xl font-bold">
                    Hey👋 I m
                </div>

                <div className=" text-4xl md:text-8xl font-bold 
                bg-gradient-to-r from-blue-600 to-cyan-500 
          bg-clip-text text-transparent tracking-widest ">
                    M Waqas
                </div>

                <div className="text-white text-2xl md:text-4xl mt-2 animate-bounce font-semibold
                tracking-widest">
                    And I m a Web Developer
                </div>
                <div className="text-gray-300 text-lg leading-relaxed mt-3 max-w-[500px]">
                    <p>
                        I specialize in creating modern, responsive, and performance-driven websites
                        that deliver exceptional user experiences. With a passion for clean code and innovative design,
                        I transform ideas into elegant and functional digital products.</p>
                </div>
                <div className="flex flex-col md:flex-row mt-5 gap-4">
                    <button className="py-2 px-1 text-lg md:py-3 md:px-4 
                    bg-gradient-to-r from-blue-600 md:w-60 to-cyan-500 hover:from-blue-700 hover:to-cyan-600
                    rounded-lg font-bold">
                        Explore Projects
                    </button>
                    <button className="py-2 px-1 text-lg md:py-3 md:px-6 
                    bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600
                    rounded-lg font-bold">
                        Hire me
                    </button>
                </div>
                   <div className='flex gap-18 mt-6 text-xl md:text-2xl'>
                       <h1 className='font-bold'>
                        2+
                        <p className='text-sm text-gray-400'>
                            Years <br /> Experience
                        </p>
                       </h1>
                       <h1 className='font-bold'>
                        12+
                        <p className='text-sm text-gray-400'>
                            Projects <br /> Completed
                        </p>
                       </h1>
                       <h1 className='font-bold'>
                        99%
                        <p className='text-sm text-gray-400'>
                            Client <br /> Rating
                        </p>
                       </h1>
                    </div>
            </div>
<div className='mt-20'>
            <img src={heroimg} alt="" className='rounded-2xl object-cover'/>
            </div>

        </div>
    )
}
export default Hero