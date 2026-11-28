import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro/about">
            Начать читать
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="Философский сайт об эфилизме">
      <HomepageHeader />
      <main>
        <div className="container margin-vert--lg">
          <div className="row">
            <div className="col col--8 col--offset-2">
              <h2>О проекте</h2>
              <p>
                Этот сайт посвящён философской позиции <strong>эфилизма</strong> — 
                взгляду, согласно которому существование всех чувствующих существ 
                связано со страданием, и предпочтительнее состояние, в котором 
                сентентных существ нет.
              </p>
              <p>
                Здесь собраны основные аргументы, разборы возражений и материалы 
                для глубокого понимания темы.
              </p>
              <p>
                <Link to="/docs/intro/about">Перейти к документации →</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
