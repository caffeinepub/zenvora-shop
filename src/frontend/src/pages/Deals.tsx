import { Clock, Flame } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import { useDealProducts } from "../hooks/useQueries";

const DEAL_PAGE_SKELS = ["dp1", "dp2", "dp3", "dp4", "dp5", "dp6"];
const COUNTDOWN = [
  { val: "08", label: "HRS" },
  { val: "14", label: "MIN" },
  { val: "32", label: "SEC" },
];

export default function Deals() {
  const { data: deals, isLoading } = useDealProducts();

  useEffect(() => {
    document.title = "Hot Deals — Zenvora";
  }, []);

  return (
    <main className="pt-16">
      <section className="relative overflow-hidden bg-card border-b border-border">
        <div className="absolute inset-0 tech-grid-bg opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-2 rounded-sm text-sm font-bold uppercase tracking-widest mb-6">
              <Flame className="w-4 h-4" />
              Limited Time Offers
            </div>
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl glow-text-orange text-primary mb-4">
              HOT DEALS
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Score massive discounts on the latest tech gadgets. These prices
              won't last long.
            </p>
          </motion.div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span>Deals refresh every 24 hours</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 mt-6">
            {COUNTDOWN.map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-background border border-primary/30 rounded-sm flex items-center justify-center">
                  <span className="font-display font-black text-2xl text-primary">
                    {item.val}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-black text-2xl sm:text-3xl">
            Today's Best Deals
          </h2>
          {!isLoading && deals && (
            <span className="text-sm text-muted-foreground">
              {deals.length} deals available
            </span>
          )}
        </div>

        {isLoading ? (
          <div
            data-ocid="product.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {DEAL_PAGE_SKELS.map((k) => (
              <ProductSkeleton key={k} />
            ))}
          </div>
        ) : !deals?.length ? (
          <div
            data-ocid="product.empty_state"
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <Flame className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="font-display font-bold text-xl mb-2">
              No deals right now
            </h3>
            <p className="text-muted-foreground">
              Check back soon for exclusive offers.
            </p>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            initial="hidden"
            animate="show"
            variants={{
              show: { transition: { staggerChildren: 0.08 } },
              hidden: {},
            }}
          >
            {deals.map((p, i) => (
              <motion.div
                key={String(p.id)}
                data-ocid={`deals.product_card.${i + 1}`}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                <ProductCard product={p} index={i + 1} showDealBadge />
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
    </main>
  );
}
