const tiers = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for personal projects and small side-hustles.",
    features: ["Single User", "10 Projects", "Basic Analytics", "Community Support"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    price: "$29",
    description: "Ideal for growing teams and serious developers.",
    features: ["Up to 5 Users", "Unlimited Projects", "Advanced Analytics", "Priority Email Support"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Advanced features for large-scale applications.",
    features: ["Unlimited Users", "Custom Integrations", "Dedicated Account Manager", "24/7 Phone Support"],
    cta: "Contact Sales",
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Choose the plan that's right for you and start building today.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`p-8 bg-white dark:bg-black border ${
                tier.popular
                  ? "border-zinc-900 dark:border-white ring-1 ring-zinc-900 dark:ring-white"
                  : "border-zinc-200 dark:border-zinc-800"
              } rounded-3xl relative`}
            >
              {tier.popular && (
                <span className="absolute top-0 right-8 -translate-y-1/2 bg-zinc-900 text-white dark:bg-white dark:text-black text-xs font-bold px-3 py-1 rounded-full">
                  POPULAR
                </span>
              )}
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
                {tier.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold text-zinc-900 dark:text-white">
                  {tier.price}
                </span>
                {tier.price !== "Free" && tier.price !== "Custom" && (
                  <span className="text-zinc-500 text-sm">/month</span>
                )}
              </div>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-8">
                {tier.description}
              </p>
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                    <svg className="w-5 h-5 text-zinc-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-bold transition-opacity hover:opacity-90 ${
                  tier.popular
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-black"
                    : "bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-white"
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
