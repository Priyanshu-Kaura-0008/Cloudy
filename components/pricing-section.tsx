import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "../styles/Home.module.css"; // Assuming CSS Modules for scoping

const Home = () => {
  return (
    <div>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logo}>
          CloudMonitor
        </Link>
        <div className={styles.navLinks}>
          <Link href="#features" className={styles.navLink}>
            Features
          </Link>
          <Link href="#solutions" className={styles.navLink}>
            Solutions
          </Link>
          <Link href="/dashboard" className={styles.navLink}>
            Dashboard
          </Link>
          <Link href="#pricing" className={styles.navLink}>
            Pricing
          </Link>
          <Link
            href="#get-started"
            className={`${styles.navLink} ${styles.primaryButton}`}
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1>
            Real-Time <span style={{ color: "#6200ea" }}>Cloud Monitoring</span>{" "}
            For Your Infrastructure
          </h1>
          <p>
            Monitor your cloud infrastructure's performance, uptime, and
            security in real-time. Stay informed with alerts and detailed
            analytics to keep your systems running smoothly.
          </p>
          <div className={styles.ctaButtons}>
            <Link
              href="/dashboard"
              className={`${styles.button} ${styles.primaryButton}`}
            >
              View Dashboard
            </Link>
            <a
              href="#features"
              className={`${styles.button} ${styles.outlineButton}`}
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.infoCards} id="features">
        <FeatureCard
          title="Real-Time Monitoring"
          description="Get real-time insights into your cloud infrastructure, including CPU usage, memory, network performance, and more."
          link="#"
        />
        <FeatureCard
          title="Alerts and Notifications"
          description="Receive instant alerts when issues arise, such as performance degradation, downtime, or security threats."
          link="#"
        />
        <FeatureCard
          title="Performance Metrics"
          description="Track key metrics such as uptime, CPU and memory usage, network latency, and more for optimal cloud management."
          link="#"
        />
      </section>

      {/* Solutions Section */}
      <section className={styles.solutionsSection} id="solutions">
        <h2>Comprehensive Cloud Monitoring Solutions</h2>
        <div className={styles.solutionCards}>
          <SolutionCard
            title="Multi-Cloud Support"
            description="Monitor resources across AWS, Azure, Google Cloud, and other platforms from a single unified dashboard."
          />
          <SolutionCard
            title="Security Monitoring"
            description="Ensure your cloud infrastructure is secure with real-time threat detection, firewall monitoring, and automated compliance checks."
          />
          <SolutionCard
            title="Cost Optimization"
            description="Analyze cloud resource usage and optimize for cost efficiency. Avoid overspending by identifying idle resources and right-sizing your deployments."
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section className={styles.pricingSection} id="pricing">
        <h2>Flexible Pricing for All Business Sizes</h2>
        <div className={styles.pricingTiers}>
          <PricingCard
            plan="Basic"
            price="$12/month"
            features={[
              "Real-Time Monitoring",
              "Alerts & Notifications",
              "Basic Reporting",
            ]}
            buttonText="Start Free Trial"
            buttonLink="#"
          />
          <PricingCard
            plan="Pro"
            price="$35/month"
            features={[
              "Advanced Metrics",
              "Multi-Cloud Support",
              "Cost Optimization",
            ]}
            buttonText="Get Started"
            buttonLink="#"
          />
          <PricingCard
            plan="Enterprise"
            price="$99/month"
            features={[
              "Security Monitoring",
              "24/7 Support",
              "Custom Integrations",
            ]}
            buttonText="Contact Sales"
            buttonLink="#"
          />
        </div>
      </section>

      {/* Footer Section */}
      <footer className={styles.footer}>
        <p>&copy; 2024 CloudMonitor, Inc. All Rights Reserved.</p>
        <p>
          Your trusted partner for real-time cloud monitoring and performance
          optimization.
        </p>
        <p>
          <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a>
        </p>
      </footer>
    </div>
  );
};

// Reusable components for the cards
const FeatureCard = ({ title, description, link }:{
    title:string,
    description:string,
    link:string
}) => (
  <div className={styles.infoCard}>
    <Image
      src="https://via.placeholder.com/50"
      alt={`${title} Icon`}
      width={50}
      height={50}
    />
    <h3>{title}</h3>
    <p>{description}</p>
    <a href={link} className={styles.learnMore}>
      Learn More
    </a>
  </div>
);

const SolutionCard = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className={styles.solutionCard}>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

const PricingCard = ({
  plan,
  price,
  features,
  buttonText,
  buttonLink,
}: {
  plan: string;
  price: string;
  features: any;
  buttonText: string;
  buttonLink: string;
}) => (
  <div className={styles.pricingCard}>
    <h3>{plan}</h3>
    <p>{price}</p>
    <ul>
      {features.map((feature: any, index: any) => (
        <li key={index}>{feature}</li>
      ))}
    </ul>
    <a href={buttonLink} className={`${styles.button} ${styles.primaryButton}`}>
      {buttonText}
    </a>
  </div>
);

export default Home;
