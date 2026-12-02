import clsx from 'clsx';
import Layout from '@theme/Layout';
import Crossplatform0Img from '@site/static/img/site/crossplatform_0.webp';
import Crossplatform1Img from '@site/static/img/site/crossplatform_1.webp';
import Crossplatform2Img from '@site/static/img/site/crossplatform_2.webp';
import Heading from '@theme/Heading';
import HeroImage from '@site/static/img/site/geyser.webp';

import styles from './index.module.scss';
import Translate from '@docusaurus/Translate';
import Admonition from '@theme/Admonition';
import Link from '@docusaurus/Link';
import { HomepageFeature } from '../components/HomepageFeature';

function HomepageHeader() {
    return (
        <header className={clsx('hero hero--primary', styles.heroBanner)}>
            <div className={styles.heroContent}>
                <img src={HeroImage} alt="EduGeyser Logo" className={styles.heroImage} />
                <img src={HeroImage} alt="EduGeyser Logo" className={styles.heroImageBackgroundBlur} />
                <div className={styles.textSection}>
                    <Heading as="h1" className="hero__title">
                        <Translate id='pages.main.title'>Connect Minecraft Education Edition to Java Servers</Translate>
                    </Heading>
                    <p className="hero__subtitle">
                        <Translate id='pages.main.subtitle'>Enable Minecraft: Education Edition clients to join your Minecraft: Java Edition server</Translate>
                    </p>
                </div>
            </div>
        </header>
    );
}

export default function Home(): JSX.Element {
    return (
        <Layout
            title="EduGeyser"
            description="Enable Minecraft: Education Edition clients to join your Minecraft: Java Edition server."
        >
            <HomepageHeader />

            <main>
                <div className={clsx(styles.features, "container")}>
                    <Admonition type="warning" title="EduGeyser is an independent fork">
                        EduGeyser is a fork of Geyser. It isn't affiliated with Microsoft or with the GeyserMC project.
                        Please don't ask GeyserMC for help with EduGeyser, because they can't help you.
                        Ask on the <Link to="https://edugeyser.org/discord">EduGeyser Discord</Link> instead.
                    </Admonition>

                    <HomepageFeature
                        title="What is EduGeyser?"
                        image={Crossplatform2Img}
                        wide
                    >
                        <Translate id="components.homepage_features.1.line1">EduGeyser is a fork of Geyser that lets Minecraft: Education Edition clients join Minecraft: Java Edition servers. Regular Bedrock Edition players can connect at the same time for true crossplay across editions.</Translate>
                        <br /><br />
                        <Translate id="components.homepage_features.1.line2">The goal of this project is to let Minecraft: Education Edition players join standard Java Edition servers as seamlessly as possible.</Translate>
                    </HomepageFeature>

                    <HomepageFeature
                        title="How does it work?"
                        image={Crossplatform1Img}
                        flipped
                    >
                        <Translate id="components.homepage_features.2">EduGeyser acts as a translator which sits between the Education Edition client and the Java server. It takes data from the client and translates it into a format the Java server understands and vice versa. EduGeyser works with any modern Minecraft version and can be installed either as a plugin or run as a standalone program.</Translate>
                    </HomepageFeature>

                    <HomepageFeature
                        title="Join from anywhere"
                        image={Crossplatform0Img}
                    >
                        <Translate id="components.homepage_features.3.line1">EduGeyser can be joined from Minecraft: Education Edition on Windows, iPad, Chromebook, and Mac. It works with a wide array of hosting providers, but can also be used as its own standalone proxy to join any Minecraft server!</Translate>
                        <br /><br />
                        <Translate id="components.homepage_features.3.line2">Players authenticate with their Microsoft 365 Education accounts, and their identities are cryptographically verified through Microsoft Education services. Install our EduFloodgate plugin so Education Edition players can join without a Java Edition account!</Translate>
                    </HomepageFeature>
                </div>
            </main>
        </Layout>
    );
}
