import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hi, I'm Pauline Bernadette S. Ochoa, an IT student. I enjoy exploring things about technology and improving my skills, especially in areas like networking, programming, and web development. </p>
        <p>During my free time, I like playing games like simulators and Mobile Legends, I also love watching horror movies. I usually listen to my favorite music when I am doing something, like cleaning and cooking because it helps me relax, motivated to do my things, and my go-to food is sinigang with my favorite drink Pepsi.</p>
        <p>In five years, I see myself working as a skilled IT proffesional, either working in the field of web development, IT Business Analyst, or Software Development. I want to continue learning and improving so I can contribute to the success of a company, while also achieving personal growth and stability.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}