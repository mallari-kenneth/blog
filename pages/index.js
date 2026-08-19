import Layout from '../components/layout'

export default function () {
  return (
    <Layout>
      <img
        src="/profile.jpg.jpg"
        alt="Kenneth Carl G. Mallari"
        width="150"
        height="150"
        style={{ borderRadius: '50%', objectFit: 'cover' }}
      />

      <h1>Kenneth Carl G. Mallari</h1>

      <p>
        Hi! I’m Kenneth Carl G. Mallari. I enjoy singing in my free time.
        My favorite music is “Kahel ng Langit” by Maki, and my favorite food
        is sinigang. In 5 years, I see myself having a stable job and using
        the skills I learned in college.
      </p>

      <p>
        (This is a sample website - you’ll be building a site like this on our
        Next.js tutorial.)
      </p>
    </Layout>
  )
}