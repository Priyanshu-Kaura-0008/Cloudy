"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

function checkJWT(storageType = "localStorage") {
  try {
    const storage =
      storageType === "sessionStorage" ? sessionStorage : localStorage;
    const jwt = storage.getItem("cloud-jwt"); // Replace 'jwt' with the key you used to store the token

    if (jwt) {
      console.log("JWT exists:", jwt);
      return true; // JWT found
    } else {
      console.log("JWT does not exist.");
      return false; // JWT not found
    }
  } catch (error) {
    console.error("Error accessing storage:", error);
    return false;
  }
}

function settJwt() {
  localStorage.setItem("cloud-jwt", "abcd");
}
const Home = () => {
  const [jwt, setJwt] = useState(false);
  useEffect(() => {
    settJwt();
    if (checkJWT()) {
      setJwt(true);
    } else {
      setJwt(false);
    }
  }, []);
  return (
    <div>
      {/* Navbar */}
      <nav className="flex justify-between items-center p-5 bg-white shadow-md">
        <Link href="/" className="text-2xl font-bold text-purple-700">
          CloudMonitor
        </Link>
        <div className="flex gap-6">
          <Link
            href="#features"
            className="text-gray-800 hover:text-purple-700"
          >
            Features
          </Link>
          <Link
            href="#solutions"
            className="text-gray-800 hover:text-purple-700"
          >
            Solutions
          </Link>
          <Link
            href="/dashboard"
            className="text-gray-800 hover:text-purple-700"
          >
            Dashboard
          </Link>
          <Link href="#pricing" className="text-gray-800 hover:text-purple-700">
            Pricing
          </Link>
          <Link
            href="#get-started"
            className="bg-purple-700 text-white py-2 px-4 rounded hover:bg-purple-800"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center bg-gray-100 py-20 text-center">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            Real-Time <span className="text-purple-700">Cloud Monitoring</span>{" "}
            For Your Infrastructure
          </h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Monitor your cloud infrastructure's performance, uptime, and
            security in real-time. Stay informed with alerts and detailed
            analytics to keep your systems running smoothly.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href={jwt ? "/dashboard" : "/auth"}
              className="bg-purple-700 text-white py-3 px-6 rounded hover:bg-purple-800"
            >
              {jwt ? "Get Started" : "Join today"}
            </Link>
            <a
              href="#features"
              className="border-2 border-purple-700 text-purple-700 py-3 px-6 rounded hover:bg-purple-100"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-10">
        <div className="flex flex-wrap gap-8 justify-center">
          <FeatureCard
            title="Real-Time Monitoring"
            description="Get real-time insights into your cloud infrastructure, including CPU usage, memory, network performance, and more."
          />
          <FeatureCard
            title="Alerts and Notifications"
            description="Receive instant alerts when issues arise, such as performance degradation, downtime, or security threats."
          />
          <FeatureCard
            title="Performance Metrics"
            description="Track key metrics such as uptime, CPU and memory usage, network latency, and more for optimal cloud management."
          />
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-20 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          Comprehensive Cloud Monitoring Solutions
        </h2>
        <div className="flex flex-wrap gap-8 justify-center">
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
      <section id="pricing" className="py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          Flexible Pricing for All Business Sizes
        </h2>
        <div className="flex flex-wrap gap-8 justify-center">
          <PricingCard
            plan="Basic"
            price="$12/month"
            features={[
              "Real-Time Monitoring",
              "Alerts & Notifications",
              "Basic Reporting",
            ]}
          />
          <PricingCard
            plan="Pro"
            price="$35/month"
            features={[
              "Advanced Metrics",
              "Multi-Cloud Support",
              "Cost Optimization",
            ]}
          />
          <PricingCard
            plan="Enterprise"
            price="$99/month"
            features={[
              "Security Monitoring",
              "24/7 Support",
              "Custom Integrations",
            ]}
          />
        </div>
      </section>

      {/* Footer Section */}
      <footer className="py-10 bg-gray-800 text-white text-center">
        <p className="mb-2">
          &copy; 2024 CloudMonitor, Inc. All Rights Reserved.
        </p>
        <p className="mb-2">
          Your trusted partner for real-time cloud monitoring and performance
          optimization.
        </p>
        <p>
          <a href="#" className="text-purple-400 hover:underline">
            Privacy Policy
          </a>{" "}
          |{" "}
          <a href="#" className="text-purple-400 hover:underline">
            Terms of Service
          </a>
        </p>
      </footer>
    </div>
  );
};

const FeatureCard = ({
  title,
  description,
}: {
  title: any;
  description: any;
}) => (
  <div className="bg-white shadow-lg rounded-lg p-6 w-80 text-center">
    <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const SolutionCard = ({
  title,
  description,
}: {
  title: any;
  description: any;
}) => (
  <div className="bg-white shadow-lg rounded-lg p-6 w-80 text-center">
    <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const PricingCard = ({
  plan,
  price,
  features,
}: {
  plan: any;
  price: any;
  features: any;
}) => (
  <div className="bg-white shadow-lg rounded-lg p-6 w-80 text-center">
    <h3 className="text-lg font-bold text-gray-800 mb-2">{plan}</h3>
    <p className="text-2xl font-semibold text-purple-700 mb-4">{price}</p>
    <ul className="text-gray-600 mb-6">
      {features.map((feature: any, index: any) => (
        <li key={index} className="mb-2">
          {feature}
        </li>
      ))}
    </ul>
    <button className="bg-purple-700 text-white py-2 px-4 rounded hover:bg-purple-800">
      Get Started
    </button>
  </div>
);

export default Home;
