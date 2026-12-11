'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2, Sparkles } from 'lucide-react';

// --- Default mirroring compete.labs-rag/ai_scoring_web.py ---
const DEFAULT_COMPETITION_CASES = [
    'Case 1: Smarter Campus and Learning. Berfokus pada solusi digital untuk membantu mahasiswa belajar, berkolaborasi, dan mengakses peluang kampus.',
    'Case 2: Stronger Communities and Everyday Services. Berfokus pada peningkatan layanan nyata atau alur kerja operasional agar lebih mudah diakses dan dikelola oleh komunitas, usaha kecil, relawan, serta penyedia layanan.',
];

interface ScoringCriterion {
    id: string;
    name: string;
    weight: number; // percent (0-100)
    focus: string;
    rubric: Record<number, string>;
}

export interface AiScoringPayload {
    cases: string[];
    evaluationCriteria: Array<{
        criteria: string;
        instruction: string;
        weight: string;
        rubricLevels: Array<{ level: number; criteria: string }>;
    }>;
}

const DEFAULT_SCORING_CRITERIA: ScoringCriterion[] = [
    {
        id: 'theme_relevance',
        name: 'Relevansi dan Kesesuaian Tema',
        weight: 25,
        focus: 'Sejauh mana solusi menjawab tantangan spesifik dari tema kompetisi.',
        rubric: {
            0: 'Tidak ada hubungan dengan tema kompetisi.',
            1: 'Hubungan dengan tema sangat lemah dan hanya bersifat umum.',
            2: 'Solusi berhubungan dengan tema, tetapi belum menjawab tantangan spesifik.',
            3: 'Solusi menjawab tantangan tema dengan jelas dan relevan.',
            4: 'Solusi sangat tepat sasaran, menjawab tantangan spesifik, dan menunjukkan kesesuaian mendalam.',
        },
    },
    {
        id: 'problem_validity',
        name: 'Kejelasan Masalah dan Validitas Argumen',
        weight: 20,
        focus: 'Seberapa kuat masalah didukung observasi atau bukti nyata.',
        rubric: {
            0: 'Tidak menjelaskan masalah.',
            1: 'Masalah hanya berupa asumsi tanpa penjelasan memadai.',
            2: 'Masalah dijelaskan, tetapi bukti dan validitas argumen terbatas.',
            3: 'Masalah jelas dan didukung observasi atau bukti yang relevan.',
            4: 'Masalah sangat terdefinisi, didukung bukti kuat, dan menunjukkan pemahaman mendalam terhadap akar masalah.',
        },
    },
    {
        id: 'innovation',
        name: 'Inovasi dan Keunggulan Solusi',
        weight: 25,
        focus: 'Keunikan value proposition dan integrasi teknologi.',
        rubric: {
            0: 'Tidak ada solusi atau inovasi yang dijelaskan.',
            1: 'Solusi sangat umum dan tidak menunjukkan keunggulan.',
            2: 'Solusi memiliki beberapa pembeda, tetapi inovasinya masih terbatas.',
            3: 'Solusi memiliki value proposition dan keunggulan yang jelas.',
            4: 'Solusi menawarkan pendekatan inovatif, pembeda kuat, dan integrasi teknologi yang relevan serta bernilai.',
        },
    },
    {
        id: 'technical_feasibility',
        name: 'Kelayakan Teknis dan Rencana Pengembangan',
        weight: 15,
        focus: 'Realisme tech stack dan rencana pengembangan.',
        rubric: {
            0: 'Tidak ada penjelasan implementasi teknis.',
            1: 'Implementasi teknis tidak realistis atau tidak jelas.',
            2: 'Ada rencana teknis, tetapi masih terdapat kekurangan signifikan.',
            3: 'Arsitektur dan rencana pengembangan realistis.',
            4: 'Arsitektur matang, pilihan teknologi tepat, dan rencana implementasi sangat realistis.',
        },
    },
    {
        id: 'impact_metrics',
        name: 'Dampak dan Metrik Keberhasilan',
        weight: 15,
        focus: 'Kejelasan target dan keterukuran manfaat.',
        rubric: {
            0: 'Tidak menjelaskan dampak.',
            1: 'Dampak hanya berupa klaim umum tanpa target.',
            2: 'Dampak dijelaskan, tetapi metrik keberhasilan belum jelas.',
            3: 'Dampak dan metrik keberhasilan terdefinisi dengan baik.',
            4: 'Dampak terukur, memiliki target kuantitatif yang jelas, dan metode evaluasi yang kuat.',
        },
    },
];

export const AiScoringSectionIcon = () => (
    <Sparkles className="w-5 h-5 text-blue-500" />
);

export default function AiScoringSubmission({
    onChange,
}: {
    onChange?: (payload: AiScoringPayload) => void;
} = {}) {
    const [themeCases, setThemeCases] = useState<string[]>(DEFAULT_COMPETITION_CASES);
    const [maxPages, setMaxPages] = useState('');
    const [criteria, setCriteria] = useState<ScoringCriterion[]>(DEFAULT_SCORING_CRITERIA);

    const totalWeight = useMemo(
        () => criteria.reduce((acc, c) => acc + (Number(c.weight) || 0), 0),
        [criteria]
    );

    useEffect(() => {
        if (!onChange) return;
        const payload: AiScoringPayload = {
            cases: themeCases.map((item) => item.trim()).filter(Boolean),
            evaluationCriteria: criteria.map((criterion) => ({
                criteria: criterion.name.trim(),
                instruction: criterion.focus.trim(),
                weight: String(criterion.weight ?? 0),
                rubricLevels: [0, 1, 2, 3, 4]
                    .map((level) => ({
                        level,
                        criteria: String(criterion.rubric[level] ?? '').trim(),
                    }))
                    .filter((level) => level.criteria !== ''),
            })),
        };
        onChange(payload);
    }, [themeCases, criteria, onChange]);

    const addThemeCase = () => setThemeCases((prev) => [...prev, '']);
    const updateThemeCase = (index: number, value: string) =>
        setThemeCases((prev) => prev.map((c, i) => (i === index ? value : c)));
    const removeThemeCase = (index: number) =>
        setThemeCases((prev) => prev.filter((_, i) => i !== index));

    const updateCriterion = (id: string, patch: Partial<ScoringCriterion>) =>
        setCriteria((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));

    const updateRubric = (id: string, level: number, value: string) =>
        setCriteria((prev) =>
            prev.map((c) =>
                c.id === id ? { ...c, rubric: { ...c.rubric, [level]: value } } : c
            )
        );
    return (
        <div className="space-y-6">
            {/* Tema Kompetisi (Case) + Max Halaman */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                        Tema Kompetisi (Case)
                    </label>
                    <div className="space-y-3">
                        {themeCases.map((value, index) => (
                            <div
                                key={index}
                                className="flex items-start space-x-3 bg-[#EFF4FF]/40 rounded-lg p-3 border border-slate-200/60"
                            >
                                <span className="shrink-0 w-6 h-6 rounded-full bg-white text-blue-600 text-[10px] font-bold flex items-center justify-center border border-blue-100 mt-1">
                                    {index + 1}
                                </span>
                                <textarea
                                    rows={2}
                                    placeholder="Deskripsi tema kompetisi..."
                                    className="flex-1 bg-white/70 focus:bg-white border border-slate-200/80 text-slate-700 py-2 px-3 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm resize-y transition-colors"
                                    value={value}
                                    onChange={(e) => updateThemeCase(index, e.target.value)}
                                />
                                {themeCases.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeThemeCase(index)}
                                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors mt-1 shrink-0"
                                        title="Hapus case"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={addThemeCase}
                        className="flex items-center space-x-2 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50/60 hover:bg-blue-50 border border-blue-200 px-4 py-2 rounded-lg transition-colors mt-3"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Tambah Tema</span>
                    </button>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                        Max Halaman
                    </label>
                    <input
                        type="number"
                        min={1}
                        placeholder="semua"
                        className="w-full bg-white border border-slate-200/80 text-slate-700 py-2.5 px-4 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
                        value={maxPages}
                        onChange={(e) => setMaxPages(e.target.value)}
                    />
                    <p className="text-[11px] text-slate-400 mt-1.5">
                        Kosongkan untuk menilai seluruh halaman dokumen.
                    </p>
                </div>
            </div>

            {/* Kriteria Penilaian */}
            <div className="pt-5 border-t border-slate-100">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h4 className="text-sm font-bold text-slate-800">Kriteria Penilaian</h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                            Setiap kriteria punya instruksi, bobot, dan rubric level 0-4 sendiri.
                        </p>
                    </div>
                    <span
                        className={`text-[11px] font-bold px-3 py-1 rounded-full border shrink-0 ${
                            Math.round(totalWeight) === 100
                                ? 'text-emerald-600 bg-emerald-50 border-emerald-200'
                                : 'text-amber-600 bg-amber-50 border-amber-200'
                        }`}
                    >
                        Total bobot: {Math.round(totalWeight * 10) / 10}%
                    </span>
                </div>

                <div className="space-y-3">
                    {criteria.map((criterion) => (
                        <div
                            key={criterion.id}
                            className="border border-slate-200 rounded-xl p-4 bg-white hover:border-blue-200 transition-colors"
                        >
                            <div className="flex justify-between items-center mb-3 gap-2">
                                <div className="flex items-center space-x-2 min-w-0">
                                    <b className="text-sm text-slate-800 truncate">{criterion.name}</b>
                                    <span className="text-[10px] font-semibold text-slate-400 bg-slate-50 border border-slate-100 rounded-full px-2 py-0.5 shrink-0">
                                        {criterion.id}
                                    </span>
                                </div>
                                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-2 py-0.5 shrink-0">
                                    {Math.round(criterion.weight * 10) / 10}%
                                </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div className="md:col-span-2">
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                                        Instruksi (focus)
                                    </label>
                                    <textarea
                                        rows={2}
                                        className="w-full bg-[#EFF4FF]/50 border border-slate-200/80 text-slate-700 py-2 px-3 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-y"
                                        value={criterion.focus}
                                        onChange={(e) =>
                                            updateCriterion(criterion.id, { focus: e.target.value })
                                        }
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                                        Bobot (%)
                                    </label>
                                    <input
                                        type="number"
                                        min={0}
                                        max={100}
                                        className="w-28 bg-[#EFF4FF]/50 border border-slate-200/80 text-slate-700 py-2 px-3 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                                        value={criterion.weight}
                                        onChange={(e) =>
                                            updateCriterion(criterion.id, {
                                                weight: Number(e.target.value) || 0,
                                            })
                                        }
                                    />
                                </div>
                            </div>
                            <details className="mt-3 group">
                                <summary className="cursor-pointer text-[10px] font-bold text-slate-400 uppercase tracking-wider hover:text-blue-600 transition-colors select-none">
                                    Rubric Level 0-4
                                </summary>
                                <div className="grid grid-cols-[70px_1fr] gap-2 mt-3 items-start">
                                    {[0, 1, 2, 3, 4].map((level) => (
                                        <React.Fragment key={level}>
                                            <span className="text-[11px] font-bold text-slate-500 pt-2">
                                                Level {level}
                                            </span>
                                            <textarea
                                                rows={2}
                                                className="w-full bg-white border border-slate-200/80 text-slate-700 py-1.5 px-2.5 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 resize-y"
                                                value={criterion.rubric[level] || ''}
                                                onChange={(e) =>
                                                    updateRubric(criterion.id, level, e.target.value)
                                                }
                                            />
                                        </React.Fragment>
                                    ))}
                                </div>
                            </details>
                        </div>
                    ))}
                </div>

                <div className="mt-3 text-xs text-slate-500">
                    Total bobot:{' '}
                    <b style={{ color: Math.round(totalWeight) === 100 ? '#059669' : '#d97706' }}>
                        {Math.round(totalWeight * 10) / 10}%
                    </b>
                </div>
            </div>
        </div>
    );
}

