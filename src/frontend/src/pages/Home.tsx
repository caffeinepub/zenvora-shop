import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Percent } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import { useDealProducts, useFeaturedProducts } from "../hooks/useQueries";
import { CATEGORIES } from "../lib/categoryImages";

const FEAT_SKELS = ["fs1", "fs2", "fs3", "fs4", "fs5", "fs6"];
const DEAL_SKELS = ["ds1", "ds2", "ds3"];

export default function Home() {
  const navigate = useNavigate();
  const { data: featured, isLoading: featuredLoading } = useFeaturedProducts();
  const { data: deals, isLoading: dealsLoading } = useDealProducts();

  useEffect(() => {
    document.title = "Zenvora Shop — The Future of Tech, Today";
  }, []);

  return (
    <main>
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-banner.dim_1200x500.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        <div className="absolute inset-0 tech-grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/30 rounded-sm text-primary text-xs font-semibold tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              New Arrivals Weekly
            </div>
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-tight mb-6">
              The Future
              <br />
              <span className="text-primary glow-text-orange">of Tech,</span>
              <br />
              Today.
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Discover trending gadgets, smartwatches, earbuds, and smart home
              devices — curated for the tech-forward generation.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop">
                <Button
                  data-ocid="home.hero_button"
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 glow-orange font-bold text-base gap-2 px-8"
                >
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/deals">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:border-primary/50 hover:text-primary font-semibold text-base gap-2"
                >
                  <Percent className="w-4 h-4" />
                  View Deals
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-black text-2xl sm:text-3xl">
            Browse Categories
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {CATEGORIES.filter((c) => c !== "All").map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() =>
                navigate({ to: "/shop", search: { category: cat } })
              }
              className="px-5 py-2.5 bg-card border border-border text-sm font-semibold rounded-sm hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-200"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display font-black text-2xl sm:text-3xl">
              Featured Products
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              Hand-picked tech essentials
            </p>
          </div>
          <Link
            to="/shop"
            className="flex items-center gap-1 text-primary text-sm font-semibold hover:underline"
          >
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        {featuredLoading ? (
          <div
            data-ocid="product.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {FEAT_SKELS.map((k) => (
              <ProductSkeleton key={k} />
            ))}
          </div>
        ) : !featured?.length ? (
          <div
            data-ocid="product.empty_state"
            className="text-center py-16 text-muted-foreground"
          >
            <p>No featured products yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.slice(0, 6).map((p, i) => (
              <motion.div
                key={String(p.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <ProductCard product={p} index={i + 1} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display font-black text-2xl sm:text-3xl">
              🔥 Hot Deals
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              Limited time offers
            </p>
          </div>
          <Link
            to="/deals"
            className="flex items-center gap-1 text-primary text-sm font-semibold hover:underline"
          >
            All Deals <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        {dealsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DEAL_SKELS.map((k) => (
              <ProductSkeleton key={k} />
            ))}
          </div>
        ) : !deals?.length ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>No deals available right now. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {deals.slice(0, 3).map((p, i) => (
              <ProductCard
                key={String(p.id)}
                product={p}
                index={i + 1}
                showDealBadge
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
