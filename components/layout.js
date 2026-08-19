import Head from 'next/head'
import Link from 'next/link'

export default function Layout({ children,}) {
  return (
    <>
      <Head>
        <title>My Personal Blog</title>
        <meta name="description" content="My personal blog" />
      </Head>

      <header>
        <nav>
          <Link href="/"></Link>
        </nav>
      </header>

      <main>{children}</main>
    </>
  )
}