export default function Contact() {
  return (
    <section
      id='contact'
      className='py-16 px-6 text-center bg-gray-50 dark:bg-gray-900'
    >
      <h3 className='text-3xl font-semibold mb-6'>Contact Me</h3>
      <p className='mb-4'>
        📧 Email:
        <a
          href='mailto:solihullahsulyman@gmail.com'
          className='text-blue-600 dark:text-purple-400 ml-2'
        >
          solihullahsulyman@gmail.com
        </a>
      </p>
      <p className='mb-4'>
        📞 Phone:
        <a
          href='tel:+2349051772499'
          className='text-blue-600 dark:text-purple-400 ml-2'
        >
          +2349051772499
        </a>
      </p>
      <p className='mb-6'>
        💬 WhatsApp:
        <a
          href='https://wa.me/2349051772499'
          target='_blank'
          className='text-blue-600 dark:text-purple-400 ml-2'
        >
          Chat on WhatsApp
        </a>
      </p>
    </section>
  )
}
