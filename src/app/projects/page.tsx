// src/app/projects/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    ArrowLeft,
    HardHat,
    Sprout,
    Stethoscope,
    GraduationCap,
    MapPin,
    CheckCircle2,
} from 'lucide-react';

type DivisionFilter = 'ALL' | 'CONSTRUCTION' | 'AGRICULTURE' | 'HEALTHCARE' | 'EDUCATION';

export default function EnterpriseProjectsPage() {
    const [filter, setFilter] = useState<DivisionFilter>('ALL');

    const projects = [
        {
            id: 'PRJ-CON-01',
            division: 'CONSTRUCTION',
            title: 'Debre Tsion Rural Sanctuary & Monastic Quarters',
            region: 'North Shewa, Amhara',
            lead: 'In-House Engineering Corp (Zero External Contractor Markup)',
            budget: '6,500,000 ETB',
            spent: '4,680,000 ETB',
            progress: 72,
            status: 'Structural Roof & Dome Framing',
        },
        {
            id: 'PRJ-AGR-02',
            division: 'AGRICULTURE',
            title: 'Arsi Highland Commercial Teff & Apiary Estate (420 Hectares)',
            region: 'Arsi Zone, Oromia',
            lead: 'Church Agricultural Land Trust (50% Local Parish Profit Share)',
            budget: '4,200,000 ETB',
            spent: '3,990,000 ETB',
            progress: 95,
            status: 'Harvest & Grain Silo Packaging Active',
        },
        {
            id: 'PRJ-HLT-03',
            division: 'HEALTHCARE',
            title: 'St. Luke Maternal & Outpatient Diagnostic Center',
            region: 'Bahir Dar Rural Corridor',
            lead: 'EOTC Health Network (Independent Licensed Medical Board)',
            budget: '11,000,000 ETB',
            spent: '6,050,000 ETB',
            progress: 55,
            status: 'Medical Equipment Installation & Staffing',
        },
        {
            id: 'PRJ-EDU-04',
            division: 'EDUCATION',
            title: 'Kidus Yared STEM & Ge’ez Boarding Academy',
            region: 'Tigray / Gondar Border',
            lead: 'EOTC Education Board (100% Free Scholarships for Rural Clergy Children)',
            budget: '8,800,000 ETB',
            spent: '7,480,000 ETB',
            progress: 85,
            status: 'Science Labs & Dormitories Completed',
        },
    ];

    const filtered =
        filter === 'ALL' ? projects : projects.filter((p) => p.division === filter);

    const getBadge = (division: string) => {
        switch (division) {
            case 'CONSTRUCTION':
                return { label: 'In-House Construction', icon: HardHat, color: 'bg-amber-100 text-amber-900' };
            case 'AGRICULTURE':
                return { label: 'Agriculture & Land', icon: Sprout, color: 'bg-emerald-100 text-emerald-900' };
            case 'HEALTHCARE':
                return { label: 'Hospitals & Clinics', icon: Stethoscope, color: 'bg-sky-100 text-sky-900' };
            default:
                return { label: 'Schools & Academies', icon: GraduationCap, color: 'bg-purple-100 text-purple-900' };
        }
    };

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
                    <Link
                        href="/transparency"
                        className="text-sm font-semibold text-stone-700 hover:text-amber-900"
                    >
                        View Financial Ledger →
                    </Link>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-extrabold text-stone-900 mb-2">
                    Administrative & Economic Wing: Live Enterprise Projects
                </h1>
                <p className="text-stone-600 mb-8 max-w-3xl">
                    Managed 100% by licensed lay engineers, agronomists, doctors, and educators. Every
                    project is audited by milestone before funds are released.
                </p>

                {/* Division Filter Tabs */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {(['ALL', 'CONSTRUCTION', 'AGRICULTURE', 'HEALTHCARE', 'EDUCATION'] as DivisionFilter[]).map(
                        (tab) => (
                            <button
                                key={tab}
                                onClick={() => setFilter(tab)}
                                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${filter === tab
                                        ? 'bg-amber-800 text-white'
                                        : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-100'
                                    }`}
                            >
                                {tab === 'ALL' ? 'All Divisions (4)' : tab}
                            </button>
                        )
                    )}
                </div>

                {/* Project Cards */}
                <div className="grid md:grid-cols-2 gap-8">
                    {filtered.map((project) => {
                        const badge = getBadge(project.division);
                        const Icon = badge.icon;
                        return (
                            <div
                                key={project.id}
                                className="bg-white rounded-2xl border border-stone-200 p-7 shadow-sm flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-4">
                                        <span
                                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${badge.color}`}
                                        >
                                            <Icon className="w-3.5 h-3.5" />
                                            {badge.label}
                                        </span>
                                        <span className="text-xs font-mono text-stone-400">{project.id}</span>
                                    </div>

                                    <h2 className="text-xl font-bold text-stone-900 mb-2">{project.title}</h2>
                                    <p className="flex items-center gap-1.5 text-xs text-stone-500 mb-4">
                                        <MapPin className="w-3.5 h-3.5 text-amber-700" />
                                        {project.region}
                                    </p>
                                    <p className="text-sm text-stone-600 mb-6">{project.lead}</p>
                                </div>

                                <div>
                                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                                        <span className="text-stone-600">Milestone Completion</span>
                                        <span className="text-amber-900">{project.progress}%</span>
                                    </div>
                                    <div className="w-full bg-stone-200 h-2.5 rounded-full overflow-hidden mb-4">
                                        <div
                                            className="bg-emerald-700 h-full rounded-full"
                                            style={{ width: `${project.progress}%` }}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between text-xs border-t border-stone-100 pt-4">
                                        <div>
                                            <span className="text-stone-400 block">Allocated / Spent</span>
                                            <span className="font-bold text-stone-800">
                                                {project.budget} / {project.spent}
                                            </span>
                                        </div>
                                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                            {project.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}

