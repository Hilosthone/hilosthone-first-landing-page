export default function About() {
  return (
    <section id='about' className='py-16 px-6 bg-gray-100 dark:bg-gray-800'>
      <h3 className='text-3xl font-semibold text-center mb-6'>About Me</h3>
      <p className='max-w-3xl mx-auto text-center mb-8'>
        I am a passionate developer and designer skilled in modern tools and
        frameworks. I specialize in building responsive websites, apps, and
        intuitive user experiences.
      </p>

      <div className='max-w-4xl mx-auto grid gap-6 sm:grid-cols-2 md:grid-cols-3'>
        <div className='p-4 rounded-lg shadow-md bg-white dark:bg-gray-700 text-center'>
          <h4 className='font-bold mb-2'>Programming Languages</h4>
          <p>
            HTML, CSS, JavaScript, TypeScript, Tailwind CSS, Bootstrap, React,
            Python
          </p>
        </div>
        <div className='p-4 rounded-lg shadow-md bg-white dark:bg-gray-700 text-center'>
          <h4 className='font-bold mb-2'>Fields</h4>
          <p>Software Developer, UI/UX Designer</p>
        </div>
        <div className='p-4 rounded-lg shadow-md bg-white dark:bg-gray-700 text-center'>
          <h4 className='font-bold mb-2'>Experience</h4>
          <p>Building scalable apps & modern UI designs</p>
        </div>
      </div>
    </section>
  )
}
