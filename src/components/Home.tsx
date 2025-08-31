export default function Home() {
  return (
    <section
      id='home'
      className='flex flex-col items-center justify-center text-center py-20 px-6'
    >
      <h2 className='text-4xl md:text-6xl font-extrabold mb-4'>
        Hi, I’m{' '}
        <span className='text-blue-600 dark:text-purple-400'>Hilosthone</span>
      </h2>
      <p className='max-w-2xl text-lg md:text-xl mb-6'>
        A Software Developer & UI/UX Designer 🚀 — I create beautiful,
        functional, and user-friendly digital experiences.
      </p>
      <a
        href='#contact'
        className='px-6 py-3 rounded-lg bg-blue-600 text-white dark:bg-purple-500 dark:hover:bg-purple-600 hover:bg-blue-700 transition'
      >
        Let’s Connect
      </a>
    </section>
  )
}
