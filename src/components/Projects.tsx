export default function Projects() {
  return (
    <section id='projects' className='py-16 px-6'>
      <h3 className='text-3xl font-semibold text-center mb-10'>My Projects</h3>

      <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto'>
        
        <div className='p-6 rounded-xl shadow-md bg-white dark:bg-gray-800 hover:shadow-lg transition'>
          <h4 className='text-xl font-bold mb-2 text-blue-600 dark:text-purple-400'>
            Personal Portfolio
          </h4>
          <p className='mb-4'>
            A responsive landing page built with React, Tailwind CSS, and
            TypeScript, featuring dark mode.
          </p>
          <a
            href='#'
            className='text-blue-500 dark:text-purple-300 hover:underline'
          >
            View Project →
          </a>
        </div>

        <div className='p-6 rounded-xl shadow-md bg-white dark:bg-gray-800 hover:shadow-lg transition'>
          <h4 className='text-xl font-bold mb-2 text-blue-600 dark:text-purple-400'>
            UI/UX Design Mockups
          </h4>
          <p className='mb-4'>
            High-fidelity designs for mobile and web apps, focusing on modern
            user experience and aesthetics.
          </p>
          <a
            href='#'
            className='text-blue-500 dark:text-purple-300 hover:underline'
          >
            View Project →
          </a>
        </div>

        <div className='p-6 rounded-xl shadow-md bg-white dark:bg-gray-800 hover:shadow-lg transition'>
          <h4 className='text-xl font-bold mb-2 text-blue-600 dark:text-purple-400'>
            Python Data Tool
          </h4>
          <p className='mb-4'>
            A Python-based script that analyzes datasets, visualizes patterns,
            and generates reports.
          </p>
          <a
            href='#'
            className='text-blue-500 dark:text-purple-300 hover:underline'
          >
            View Project →
          </a>
        </div>
      </div>
    </section>
  )
}
