'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ShieldCheck,
  HeartHandshake,
  HardHat,
  Sprout,
  Stethoscope,
  CheckCircle2,
  Lock,
  Loader2,
  Percent,
} from 'lucide-react';

type PoolCode = 'CLERGY_EQUALIZATION' | 'CONSTRUCTION_CORP' | 'AGRICULTURE_TRUST' | 'HEALTH_EDU';
type GatewayRegion = 'DIASPORA_USD' | 'ETHIOPIA_ETB';
type ServiceType =
  | 'GENERAL_POOL'
  | 'MONTHLY_TITHE_ASRAT'
  | 'MEZMUR_YOUTH_PROGRAM'
  | 'SACRAMENT_MEMORIAL'
  | 'HOLIDAY_FEAST_GIFT';

export default function GivePage() {
  const [selectedPool, setSelectedPool] = useState<PoolCode>('CLERGY_EQUALIZATION');
  const [region, setRegion] = useState<GatewayRegion>('DIASPORA_USD');
  const [frequency, setFrequency] = useState<'MONTHLY' | 'ONCE'>('MONTHLY');
  const [amount, setAmount] = useState<number>(50);
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [receiptRef, setReceiptRef] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [serviceType, setServiceType] = useState<ServiceType>('MONTHLY_TITHE_ASRAT');
  const [usePercentage, setUsePercentage] = useState<boolean>(false);
  const [monthlyIncome, setMonthlyIncome] = useState<number>(3000);
  const [percentageRate, setPercentageRate] = useState<number>(10);

  const pools = [
    {
      code: 'CLERGY_EQUALIZATION' as PoolCode,
      title: 'Central Clergy Equalization Pool',
      tag: '100% Direct-to-Priest Bank Transfer',
      desc: 'Pays guaranteed monthly salaries and +25% rural hardship bonuses to rural Kesis & Diyakon.',
      icon: HeartHandshake,
    },
    {
      code: 'CONSTRUCTION_CORP' as PoolCode,
      title: 'In-House Engineering & Construction',
      tag: 'Zero External Contractor Markup',
      desc: 'Funds bulk materials and church engineers building rural sanctuaries at cost.',
      icon: HardHat,
    },
    {
      code: 'AGRICULTURE_TRUST' as PoolCode,
      title: 'Rural Agriculture & Land Development',
      tag: 'Self-Sustaining Endowment',
      desc: 'Equips monastery and rural parish farms with irrigation, tractors, and commercial crops.',
      icon: Sprout,
    },
    {
      code: 'HEALTH_EDU' as PoolCode,
      title: 'Schools, Clinics & Clergy Scholarships',
      tag: 'Institutional Social Wing',
      desc: 'Builds rural clinics and provides free K–12 STEM & Ge’ez schooling for rural clergy children.',
      icon: Stethoscope,
    },
  ];

  const serviceOptions: { code: ServiceType; label: string }[] = [
    { code: 'MONTHLY_TITHE_ASRAT', label: 'Monthly Membership & Tithe (Asrat)' },
    { code: 'MEZMUR_YOUTH_PROGRAM', label: 'Mezmur Choir, Youth & Elders Program Fee' },
    { code: 'SACRAMENT_MEMORIAL', label: 'Baptism, Wedding & Memorial (Teskar) Service' },
    { code: 'HOLIDAY_FEAST_GIFT', label: 'Timket, Fasika & Meskel Feast Offering' },
    { code: 'GENERAL_POOL', label: 'Direct Restricted Pool Contribution' },
  ];

  const presets =
    region === 'DIASPORA_USD'
      ? Array(25, 50, 100, 250, 500)
      : Array(500, 1000, 2500, 5000, 10000);
  const percentagePresets = Array(2, 5, 10, 15, 20);
  const currencySymbol = region === 'DIASPORA_USD' ? '$' : 'ETB ';

  const handleRegionSwitch = (newRegion: GatewayRegion) => {
    setRegion(newRegion);
    if (usePercentage) {
      const defaultIncome = newRegion === 'DIASPORA_USD' ? 3000 : 15000;
      setMonthlyIncome(defaultIncome);
      setAmount(Math.round((defaultIncome * percentageRate) / 100));
    } else {
      setAmount(newRegion === 'DIASPORA_USD' ? 50 : 1000);
    }
    setReceiptRef(null);
    setErrorMsg(null);
  };

  const handlePercentageChange = (newIncome: number, newRate: number) => {
    setMonthlyIncome(newIncome);
    setPercentageRate(newRate);
    setAmount(Math.max(1, Math.round((newIncome * newRate) / 100)));
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          poolCode: selectedPool,
          serviceType,
          percentageRate: usePercentage ? percentageRate : null,
          region,
          frequency,
          amount,
          donorName,
          donorEmail,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to initialize checkout');
      }

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }

      if (data.simulated && data.txRef) {
        setReceiptRef(data.txRef);
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const activePoolObj = pools.find((p) => p.code === selectedPool)!;
  const activeServiceObj = serviceOptions.find((s) => s.code === serviceType)!;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-amber-900 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-4 text-sm font-semibold">
            <Link href="/transparency" className="text-stone-600 hover:text-amber-900">
              Audit Ledger
            </Link>
            <Link href="/projects" className="text-stone-600 hover:text-amber-900">
              Projects
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="max-w-2xl mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold mb-3">
            <ShieldCheck className="w-4 h-4" />
            Fund-Tagged Digital Escrow • Zero Cash Leakage
          </span>
          <h1 className="text-3xl font-extrabold text-stone-900 mb-2">
            Direct Impact & Equalization Giving
          </h1>
          <p className="text-stone-600">
            Select the exact restricted pool for your contribution. Every transaction is tagged in
            our central ledger and audited by independent CPAs.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
              1. Choose Restricted Destination Pool
            </h2>
            {pools.map((pool) => {
              const Icon = pool.icon;
              const isSelected = selectedPool === pool.code;
              return (
                <button
                  key={pool.code}
                  type="button"
                  onClick={() => {
                    setSelectedPool(pool.code);
                    setReceiptRef(null);
                    setErrorMsg(null);
                  }}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition flex items-start gap-4 ${isSelected
                    ? 'border-amber-800 bg-amber-50/40 shadow-sm'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                >
                  <div
                    className={`p-3 rounded-xl shrink-0 ${isSelected ? 'bg-amber-800 text-white' : 'bg-stone-100 text-stone-700'
                      }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-stone-900">{pool.title}</h3>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                        {pool.tag}
                      </span>
                    </div>
                    <p className="text-sm text-stone-600">{pool.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-stone-200 p-7 shadow-sm sticky top-24">
              {receiptRef ? (
                <div className="text-center py-6 space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-emerald-700 mx-auto" />
                  <h3 className="text-xl font-extrabold text-stone-900">
                    Digital Audit Receipt Issued
                  </h3>
                  <p className="text-sm text-stone-600">
                    Your contribution of{' '}
                    <span className="font-bold text-stone-900">
                      {currencySymbol}
                      {amount.toLocaleString()}
                    </span>{' '}
                    ({frequency === 'MONTHLY' ? 'Monthly Recurring' : 'One-Time'}) for{' '}
                    <span className="font-semibold text-stone-800">{activeServiceObj.label}</span>{' '}
                    has been tagged to{' '}
                    <span className="font-bold text-amber-900">{activePoolObj.title}</span>.
                  </p>
                  <div className="bg-stone-100 p-3 rounded-lg font-mono text-xs text-stone-800">
                    Ledger Tx Ref: {receiptRef}
                  </div>
                  <div className="pt-4 flex flex-col gap-2">
                    <Link
                      href="/transparency"
                      className="w-full py-2.5 rounded-lg bg-amber-800 text-white text-sm font-semibold hover:bg-amber-900 transition"
                    >
                      Verify on Live Transparency Ledger
                    </Link>
                    <button
                      type="button"
                      onClick={() => setReceiptRef(null)}
                      className="w-full py-2 text-xs font-semibold text-stone-500 hover:text-stone-800"
                    >
                      Make Another Contribution
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
                    2. Select Gateway, Service & Amount
                  </h2>

                  <div className="grid grid-cols-2 gap-2 p-1 bg-stone-100 rounded-xl">
                    <button
                      type="button"
                      onClick={() => handleRegionSwitch('DIASPORA_USD')}
                      className={`py-2 text-xs font-bold rounded-lg transition ${
                        region === 'DIASPORA_USD'
                          ? 'bg-white text-amber-900 shadow-sm'
                          : 'text-stone-600'
                      }`}
                    >
                      Diaspora (USD • Stripe)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRegionSwitch('ETHIOPIA_ETB')}
                      className={`py-2 text-xs font-bold rounded-lg transition ${
                        region === 'ETHIOPIA_ETB'
                          ? 'bg-white text-amber-900 shadow-sm'
                          : 'text-stone-600'
                      }`}
                    >
                      Ethiopia (ETB • Chapa/Telebirr)
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      Payment Purpose / Church Service
                    </label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value as ServiceType)}
                      className="w-full rounded-lg border border-stone-300 p-2.5 text-xs font-semibold text-stone-800 bg-white"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFrequency('MONTHLY')}
                      className={`py-2 rounded-lg border text-xs font-bold transition ${
                        frequency === 'MONTHLY'
                          ? 'border-amber-800 bg-amber-50 text-amber-900'
                          : 'border-stone-200 text-stone-600'
                      }`}
                    >
                      Monthly Recurring
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('ONCE')}
                      className={`py-2 rounded-lg border text-xs font-bold transition ${
                        frequency === 'ONCE'
                          ? 'border-amber-800 bg-amber-50 text-amber-900'
                          : 'border-stone-200 text-stone-600'
                      }`}
                    >
                      One-Time Payment
                    </button>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-semibold text-stone-600">Amount Mode</span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !usePercentage;
                        setUsePercentage(next);
                        if (next) {
                          handlePercentageChange(monthlyIncome, percentageRate);
                        }
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition ${
                        usePercentage
                          ? 'bg-amber-800 text-white'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      <Percent className="w-3 h-3" />
                      {usePercentage ? 'Percentage Mode On' : 'Calculate by % of Income'}
                    </button>
                  </div>

                  {usePercentage ? (
                    <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-3">
                      <div className="grid grid-cols-5 gap-1.5">
                        {percentagePresets.map((pct) => (
                          <button
                            key={pct}
                            type="button"
                            onClick={() => handlePercentageChange(monthlyIncome, pct)}
                            className={`py-1.5 rounded-lg text-xs font-bold border transition ${
                              percentageRate === pct
                                ? 'bg-amber-800 text-white border-amber-800'
                                : 'bg-white text-stone-700 border-stone-200'
                            }`}
                          >
                            {pct}%
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                            Monthly Income ({region === 'DIASPORA_USD' ? 'USD' : 'ETB'})
                          </label>
                          <input
                            type="number"
                            min={1}
                            value={monthlyIncome}
                            onChange={(e) =>
                              handlePercentageChange(Number(e.target.value), percentageRate)
                            }
                            className="w-full rounded-lg border border-stone-300 p-2 text-xs font-bold bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                            Custom % Rate
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={100}
                            value={percentageRate}
                            onChange={(e) =>
                              handlePercentageChange(monthlyIncome, Number(e.target.value))
                            }
                            className="w-full rounded-lg border border-stone-300 p-2 text-xs font-bold bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-5 gap-2">
                      {presets.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setAmount(val)}
                          className={`py-2 rounded-lg text-xs font-bold border transition ${
                            amount === val
                              ? 'bg-amber-800 text-white border-amber-800'
                              : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          {region === 'DIASPORA_USD' ? `$${val}` : val}
                        </button>
                      ))}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      Final Payment Amount ({region === 'DIASPORA_USD' ? 'USD' : 'ETB'})
                    </label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="w-full rounded-lg border border-stone-300 p-2.5 font-bold text-stone-900"
                    />
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Full Name (or leave blank for Anonymous)"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 p-2.5 text-sm"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email for 501(c)(3) / Audit Receipt"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 p-2.5 text-sm"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-amber-800 text-white font-bold text-sm hover:bg-amber-900 transition flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Connecting to Escrow Gateway...
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        Commit {currencySymbol}
                        {amount.toLocaleString()} ({activePoolObj.title})
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
