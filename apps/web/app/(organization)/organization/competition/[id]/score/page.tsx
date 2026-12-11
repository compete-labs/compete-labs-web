'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { ChevronRight, ArrowLeft, MessageSquareText, ArrowUpRight, Loader2 } from 'lucide-react';
import { buildTeamScoresFromScoringCaches, scoreColor } from './_data';
import { fetchScoringCachesByCompetition } from '@/lib/competitions-api';

export default function CompetitionScorePage() {
    const router = useRouter();
    const params = useParams();
    const compId = (params?.id as string) || '';

    const { data: scoringCaches = [], isLoading: isLoadingScores } = useQuery({
        queryKey: ["scoring-caches", compId],
        queryFn: () => fetchScoringCachesByCompetition(compId, 100),
        enabled: Boolean(compId),
    });
    const teamScores = buildTeamScoresFromScoringCaches(scoringCaches);

    return (
        <div className="w-full bg-[#F8F9FF] py-10 font-sans text-slate-800">
            <div className="mx-auto max-w-7xl px-5 md:px-10 flex flex-col">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center text-sm text-slate-500 mb-2">
                        <span>Dashboard</span>
                        <ChevronRight className="w-4 h-4 mx-1" />
                        <span>Competition Detail</span>
                        <ChevronRight className="w-4 h-4 mx-1" />
                        <span className="text-blue-600 font-medium">Score &amp; Feedback</span>
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Score &amp; Feedback</h1>
                    <p className="text-slate-500 mt-1 text-sm">
                        Lihat skor akhir dan feedback penilaian juri untuk setiap tim pada kompetisi ini.
                    </p>
                </div>

                {/* Score & Feedback Card */}
                <div className="bg-white rounded-xl p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                        <div>
                            <p className="text-xs font-bold text-blue-600 tracking-wider uppercase mb-1">
                                Evaluation Result
                            </p>
                            <h2 className="text-xl font-bold text-slate-800">Team Scores &amp; Jury Feedback</h2>
                            <p className="text-sm text-slate-500 mt-1">
                                Daftar skor dan catatan hasil AI scoring untuk setiap tim pada kompetisi ini.
                            </p>
                        </div>
                        <span className="text-xs font-medium text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                            {teamScores.length} Teams Evaluated
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    <th className="py-3 pr-4 font-semibold">Rank</th>
                                    <th className="py-3 pr-4 font-semibold">Team Name</th>
                                    <th className="py-3 pr-4 font-semibold">Score</th>
                                    <th className="py-3 font-semibold">Feedback</th>
                                </tr>
                            </thead>
                            <tbody>
                                {isLoadingScores ? (
                                    <tr>
                                        <td colSpan={4} className="py-8 text-center text-slate-400">
                                            <Loader2 className="w-5 h-5 animate-spin inline mr-2 text-blue-600" />
                                            <span>Loading team scores...</span>
                                        </td>
                                    </tr>
                                ) : teamScores.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="py-8 text-center text-slate-400">
                                            Belum ada hasil AI scoring untuk kompetisi ini.
                                        </td>
                                    </tr>
                                ) : (
                                    teamScores.map((team, index) => (
                                    <tr key={team.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/60 transition-colors">
                                        <td className="py-4 pr-4">
                                            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                                                index === 0
                                                    ? "bg-amber-100 text-amber-700"
                                                    : index === 1
                                                        ? "bg-slate-200 text-slate-600"
                                                        : index === 2
                                                            ? "bg-orange-100 text-orange-700"
                                                            : "bg-slate-50 text-slate-500"
                                            }`}>
                                                {index + 1}
                                            </span>
                                        </td>
                                        <td className="py-4 pr-4">
                                            <Link
                                                href={`/organization/competition/${compId}/score/${team.slug}`}
                                                className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-blue-600 transition-colors whitespace-nowrap"
                                            >
                                                {team.teamName}
                                                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                                            </Link>
                                            <div className="mt-0.5">
                                                <Link
                                                    href={`/organization/competition/${compId}/score/${team.slug}`}
                                                    className="text-[11px] font-medium text-blue-600 hover:text-blue-700 hover:underline"
                                                >
                                                    View Details
                                                </Link>
                                            </div>
                                        </td>
                                        <td className="py-4 pr-4">
                                            <span className={`inline-flex items-center justify-center min-w-12 px-2.5 py-1 rounded-lg border text-sm font-bold tabular-nums ${scoreColor(team.score)}`}>
                                                {team.score}
                                            </span>
                                        </td>
                                        <td className="py-4">
                                            <div className="flex items-start gap-2.5 max-w-xl">
                                                <MessageSquareText className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                                                <span className="text-xs leading-relaxed text-slate-600">
                                                    {team.feedback}
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Back to competition */}
                <div className="mt-6">
                    <button
                        type="button"
                        onClick={() => router.push(compId ? `/organization/competition/${compId}` : '/organization/competition')}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back to Competition Detail</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
