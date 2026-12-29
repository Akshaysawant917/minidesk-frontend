import Link from 'next/link';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    items: ['30 days of work logs', '50 tasks', '100 notes', 'JSON export'],
    href: '/signup',
    action: 'Create free account',
  },
  {
    name: 'Pro',
    price: '$2',
    period: 'a month',
    items: [
      'Unlimited work logs',
      'Unlimited tasks and notes',
      'Markdown, JSON and CSV export',
      'Dark mode themes',
      'Priority support',
    ],
    href: '/signup?plan=pro',
    action: 'Sign up for Pro',
    highlighted: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-16 sm:px-8 lg:py-20">
      <h2 className="text-balance text-center font-display text-5xl font-semibold leading-none tracking-[-0.035em] sm:text-7xl">
        Free, or two dollars
      </h2>
      <p className="mt-6 text-center text-lg text-soft sm:text-xl">No credit card needed to start.</p>

      <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col rounded-3xl p-8 sm:p-10 ${
              plan.highlighted ? 'bg-night text-mist' : 'bg-mist'
            }`}
          >
            <h3 className="font-display text-2xl font-semibold">{plan.name}</h3>
            <p className="mt-4 flex items-baseline gap-3">
              <span
                className="font-display text-8xl font-semibold tracking-[-0.05em]"
              >
                {plan.price}
              </span>
              <span className="text-lg opacity-70">{plan.period}</span>
            </p>
            <ul className="mb-10 mt-7 space-y-3 text-lg">
              {plan.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={plan.href}
              className={`mt-auto rounded-full px-6 py-4 text-center text-lg font-semibold transition-colors ${
                plan.highlighted ? 'bg-white text-night hover:bg-haze' : 'border-2 border-night hover:bg-night hover:text-white'
              }`}
            >
              {plan.action}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
