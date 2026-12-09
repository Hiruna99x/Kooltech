import { CATEGORIES } from "@/data/products";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const categoryDetails: Record<string, { icon: string; description: string }> = {
  Compressor: {
    icon: "⚙️",
    description: "Reliable compressors for AC and refrigeration applications.",
  },
  Refrigerant: {
    icon: "🧊",
    description: "Quality refrigerant gases for cooling and HVAC systems.",
  },
  Lubricants: {
    icon: "🛢️",
    description: "Premium refrigeration Lubricants for smooth compressor performance.",
  },
  "Fan Motors": {
    icon: "🌀",
    description: "Durable replacement motors for AC and appliance repairs.",
  },
  Thermostats: {
    icon: "🌡️",
    description: "Precise temperature control for refrigeration and cooling systems.",
  },
  "Other Products": {
    icon: "🔧",
    description: "Additional spare parts and components for HVAC and appliances.",
  },
};

const brands = [
  { name: "Daikin", logo: "/images/brands/daikin.png" },
  { name: "Huayi", logo: "/images/brands/huayi.png" },
  { name: "Embraco", logo: "/images/brands/embraco.png" },
  { name: "Cubigel", logo: "/images/brands/cubigel.png" },
  { name: "Lubrizol", logo: "/images/brands/lubrizol.png" },
  { name: "Primalec", logo: "/images/brands/primalec.png" },
  { name: "Sanmu", logo: "/images/brands/sanmu.png" },
  { name: "Value", logo: "/images/brands/value.png" },
];

const authorizedDistribution = [
  { brand: "Lubrizol", detail: "Emkarate RL Lubricants" },
  { brand: "Primalec", detail: "PAG Lubricants" },
  { brand: "Genesson", detail: "Refrigerants" },
  { brand: "Embraco", detail: "Refrigeration Compressors" },
  { brand: "Huayi & Cubigel", detail: "Refrigeration Compressors" },
  { brand: "Donper", detail: "Refrigeration Compressors" },
];

function BrandLogo({ brand }: { brand: { name: string; logo: string } }) {
  return (
    <div className={styles.brandCard}>
      <Image
        src={brand.logo}
        alt={`${brand.name} logo`}
        width={150}
        height={70}
        className={styles.brandLogo}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <div className={styles.homePage}>
      <section className={`${styles.hero} ${styles.heroBackground}`}>
        <div className={`${styles.glow} ${styles.glowOne}`} />
        <div className={`${styles.glow} ${styles.glowTwo}`} />

        <div className="section">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <span className={styles.heroBadge}>
                PREMIUM HVAC PARTS • TRUSTED BRANDS • EXPERT SUPPORT
              </span>

              <h1 className={styles.heroTitle}>
                Premium
                <span>AC & Refrigeration</span>
                Components
              </h1>

              <p className={styles.heroText}>
                Your trusted source for compressors, refrigerants, AC spare
                parts, oils and appliance components. Quality products backed by
                expert support.
              </p>

              <div className={styles.heroButtons}>
                <Link href="/products" className="btn-primary">
                  Browse Products
                </Link>

                <Link href="/contact" className="btn-secondary">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className={styles.productShowcase}>
              <div className={styles.slideProduct}>
                <Image
                  src="/images/slidesShow/compressor.png"
                  alt="Compressor"
                  fill
                  priority
                  className={`${styles.productImage} ${styles.slideOne}`}
                />

                <Image
                  src="/images/slidesShow/r410a.jpg"
                  alt="Refrigeration Oil"
                  fill
                  className={`${styles.productImage} ${styles.slideTwo}`}
                />

                <Image
                  src="/images/slidesShow/pag.jpg"
                  alt="PAG Lubricant"
                  fill
                  className={`${styles.productImage} ${styles.slideThree}`}
                />

                <Image
                  src="/images/slidesShow/cubigel-page.jpg"
                  alt="Cubigel Compressor"
                  fill
                  className={`${styles.productImage} ${styles.slideFour}`}
                />

                <Image
                  src="/images/slidesShow/cubigel-mxh210na.jpg"
                  alt="Cubigel MXH210NA R404A Compressor"
                  fill
                  className={`${styles.productImage} ${styles.slideFive}`}
                />

                <Image
                  src="/images/slidesShow/value-vacuum-pump.jpg"
                  alt="Value R32 Vacuum Pump"
                  fill
                  className={`${styles.productImage} ${styles.slideSix}`}
                />
              </div>

              <div className={styles.slideDots}>
                <span className={styles.dotOne}></span>
                <span className={styles.dotTwo}></span>
                <span className={styles.dotThree}></span>
                <span className={styles.dotFour}></span>
                <span className={styles.dotFive}></span>
                <span className={styles.dotSix}></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className={styles.brandVessel}>
          <div className={styles.sectionHeader}>

            <h2 className="section-title">
              Premium <span className={styles.blueText}>Quality • </span> Trusted <span className={styles.blueText}>Brands</span>
            </h2>
          </div>

          <div className={styles.brandMarquee}>
            <div className={styles.brandTrack}>
              {[...brands, ...brands].map((brand, i) => (
                <BrandLogo key={`${brand.name}-${i}`} brand={brand} />
              ))}
            </div>
          </div>
          <p className={styles.brandSubtitle}>
            Partnering with the world's most trusted brands to deliver quality,
            reliability, and performance — all under one roof.
          </p>

          <div className={styles.distributorBlock}>
            <h3 className={styles.distributorTitle}>
              Authorized <span className={styles.blueText}>Distributor</span> for
            </h3>

            <div className={styles.distributorGrid}>
              {authorizedDistribution.map((item) => (
                <div key={item.brand} className={styles.distributorItem}>
                  <span className={styles.distributorCheck}>✓</span>
                  <span>
                    <strong>{item.brand}</strong> {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className={styles.sectionDivider}></div>

      <section className="section">
        <div className={styles.sectionHeader}>
          <h2 className="section-title">
            Product <span className={styles.blueText}>Categories</span>
          </h2>

          <p className="section-subtitle">
            Everything you need for HVAC servicing and repairs.
          </p>
        </div>

        <div className={styles.categoryGrid}>
          {CATEGORIES.map((category) => (
            <div key={category} className={styles.categoryCard}>
              <div className={styles.categoryIcon}>
                {categoryDetails[category]?.icon ?? "🔧"}
              </div>

              <h3>{category}</h3>
              <p>{categoryDetails[category]?.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}