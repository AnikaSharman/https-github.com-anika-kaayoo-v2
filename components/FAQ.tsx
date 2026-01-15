import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = [
    {
      title: "Market Research & Feasibility",
      questions: [
        {
          q: "What is the demand for EV charging stations in my target area?",
          a: "Recent analysis suggests that the EU-27 will need at least 3.4 million operational public charging points by 2030. EU electric car sales grew three times faster than charging point installation between 2017 and 2023. You can explore projected demand on sites like Statista."
        },
        {
          q: "Who are my potential customers?",
          a: "Potential customers range from Individual EV Owners (Homeowners, Apartment Residents) to Businesses (Workplaces, Retailers), Fleet Operators, and the Public Sector (Municipalities). Hotels and Real Estate Developers also represent key customer segments."
        },
        {
          q: "What are the current and projected growth trends?",
          a: "The EV market is set for robust growth, driven by technological advancements, stricter emission regulations, and increasing consumer acceptance. Analysts predict continued exponential growth with substantial market penetration by 2030."
        }
      ]
    },
    {
      title: "Location & Installation",
      questions: [
        {
          q: "What permits and licenses are required?",
          a: "You may need a Commercial Electricity connection, Electrical Permit, Building Permit (for commercial spaces), Environmental Permits, and a Business License. Public charging stations may require additional local authority approvals."
        },
        {
          q: "Are there specific regulations or standards?",
          a: "Yes. Key standards include NEC (National Electrical Code) for safety, IEC (International Electrotechnical Commission) for international standards, and SAE (Society of Automotive Engineers) for connector types and communication protocols."
        }
      ]
    },
    {
      title: "Technology & Partnerships",
      questions: [
        {
          q: "Which software solutions are essential?",
          a: "Essential solutions include a Subscription Charging Management System (SCMS) for remote management, a Payment Processing System for handling transactions, and a Mobile App or Web Portal for user access."
        },
        {
          q: "Should I partner with established networks or go independent?",
          a: "Partnering offers brand recognition, network access, and support. Going independent offers full control, flexibility, and potentially higher profit margins but requires more investment in marketing and infrastructure."
        }
      ]
    },
    {
      title: "Financial Considerations",
      questions: [
        {
          q: "What is the initial investment and operational cost?",
          a: "Investment includes one-time Hardware Purchase and a Geographical Fee. Recurring costs include SCMS License/Subscription Fees (based on charger count) and Transaction costs per use."
        },
        {
          q: "Are there government incentives available?",
          a: "Yes, governments globally promote EV adoption with grants, tax credits, and rebates for installing charging infrastructure."
        }
      ]
    },
    {
      title: "Operations & Maintenance",
      questions: [
        {
          q: "How will I manage and maintain the stations?",
          a: "Use our Subscription Charging Management System (SCMS) for remote monitoring, billing, and diagnostics, integrated with a secure Payment Processing System."
        },
        {
          q: "What customer support services will be needed?",
          a: "We provide Software Support (24/7 Technical Assistance, User Training) and Hardware Support via a 'Train-the-Trainer' model, manuals, and spare parts provision."
        }
      ]
    },
    {
      title: "Marketing",
      questions: [
        {
          q: "How can customers find my public EV charger?",
          a: "Through networks accessible via apps, interoperability (OCPP) allowing visibility across multiple networks, and navigation software like Google Maps."
        }
      ]
    }
  ];

  const toggle = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    // Simulating single open item for simplicity, or we can track composite key
    // Let's just use a simple string key for active state
    // Actually, let's keep it simple: index logic needs update for nested.
    // Let's flatten for the UI logic or just match against a string id.
  };

  // Simplified: Flattening for rendering or nested loop?
  // Let's render categories nicely.

  return (
    <section className="pt-[164px] pb-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-12 uppercase tracking-tight leading-tight">Frequently Asked Questions</h2>
          <p className="text-slate-500">Everything you need to know about starting your EV business.</p>
        </div>

        <div className="space-y-12">
          {categories.map((cat, catIdx) => (
            <div key={catIdx}>
              <h3 className="text-xl font-bold text-slate-900 mb-6 pl-2 border-l-4 border-green-500">{cat.title}</h3>
              <div className="space-y-4">
                {cat.questions.map((item, qIdx) => {
                  const isActive = activeIndex === (catIdx * 100 + qIdx);
                  return (
                    <div key={qIdx} className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all hover:border-green-200 hover:shadow-md">
                      <button
                        onClick={() => setActiveIndex(isActive ? null : (catIdx * 100 + qIdx))}
                        className="w-full flex justify-between items-center p-6 text-left"
                      >
                        <span className={`font-medium text-lg pr-8 transition-colors ${isActive ? 'text-green-600' : 'text-slate-700'}`}>
                          {item.q}
                        </span>
                        <span className={`p-2 rounded-full transition-colors flex-shrink-0 ${isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                          {isActive ? <Minus size={18} /> : <Plus size={18} />}
                        </span>
                      </button>

                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="px-6 pb-6 text-slate-500 leading-relaxed border-t border-slate-100 pt-4 text-base">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;