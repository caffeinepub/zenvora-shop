import { DollarSign, Shield, Truck, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

const PILLARS = [
  {
    icon: Shield,
    title: "Curated Quality",
    desc: "Every product is hand-selected by our tech experts for performance, reliability, and value. We only recommend what we'd buy ourselves.",
  },
  {
    icon: DollarSign,
    title: "Best Prices",
    desc: "We partner with top retailers and negotiate the lowest prices so you never overpay. Plus, we highlight deals and discounts automatically.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Orders are fulfilled through trusted partners with fast shipping, easy returns, and buyer protection built right in.",
  },
];

export default function About() {
  useEffect(() => {
    document.title = "About — Zenvora Shop";
  }, []);

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 tech-grid-bg opacity-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-24 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-widest mb-6">
              <Zap className="w-3.5 h-3.5" />
              Our Story
            </div>
            <h1 className="font-display font-black text-5xl sm:text-6xl leading-tight mb-6">
              Bringing Tomorrow's
              <br />
              <span className="text-primary">Tech to You</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Zenvora Shop was born from a simple frustration: finding great
              tech products takes too long. We built the ultimate destination
              for tech enthusiasts who want only the best — curated, verified,
              and fairly priced.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-black text-3xl sm:text-4xl mb-5">
              The Zenvora <span className="text-primary">Mission</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                We believe great technology should be accessible to everyone.
                Our team of tech enthusiasts scours the globe to find gadgets
                that genuinely improve your life — not just the ones with the
                best marketing budgets.
              </p>
              <p>
                From AI-powered smartwatches to ultra-clear wireless earbuds, we
                test, compare, and recommend only the products that meet our
                strict quality standards. Every listing you see has been
                reviewed against real-world performance benchmarks.
              </p>
              <p>
                Through our affiliate partnerships, we earn a small commission
                on each sale — which funds our research and helps us keep the
                platform free. You never pay more; we just get rewarded for
                connecting you with the right product.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: "Products Curated", value: "500+" },
              { label: "Happy Customers", value: "10K+" },
              { label: "Brands Partnered", value: "80+" },
              { label: "Deals Per Month", value: "200+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-card border border-border rounded-sm p-6 text-center hover:border-primary/30 transition-colors"
              >
                <div className="font-display font-black text-3xl text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display font-black text-3xl sm:text-4xl mb-3">
            Why Choose Zenvora?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Three core promises we make to every customer.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-sm p-6 hover:border-primary/30 card-hover"
            >
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-sm flex items-center justify-center mb-5">
                <pillar.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-lg mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
