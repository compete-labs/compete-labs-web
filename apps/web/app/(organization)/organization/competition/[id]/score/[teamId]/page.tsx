'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { ChevronRight, ArrowLeft, MessageSquareText, Users, Loader2 } from 'lucide-react';
import { buildTeamScoresFromScoringCaches, scoreColor, scoreBarColor } from '../_data';
import { fetchScoringCachesByCompetition } from '@/lib/competitions-api';

export default function TeamScoreDetailPage() {
    const params = useParams();
    const compId = (params?.id as string) || '';
    const teamSlug = params?.teamId as string | undefined;

    const { data: scoringCaches = [], isLoading } = useQuery({
        queryKey: ["scoring-caches", compId],
        queryFn: () => fetchScoringCachesByCompetition(compId, 100),
        enabled: Boolean(compId),
    });

    const team = useMemo(
        () =>
            buildTeamScoresFromScoringCaches(scoringCaches).find(
                (item) => String(item.slug) === String(teamSlug),
            ),
        [scoringCaches, teamSlug],
    );

    if (isLoading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center p-6 text-slate-500">
                <Loader2 className="w-6 h-6 animate-spin text-blue-600 mr-2" />
                <span>Loading team score...</span>
            </div>
        );
    }

    if (!team) {
        return (
            <div className="w-full bg-[#F8F9FF] py-10 font-sans text-slate-800">
                <div className="mx-auto max-w-7xl px-5 md:px-10 flex flex-col items-center justify-center py-20 text-center">
                    <Users className="w-10 h-10 text-slate-300 mb-4" />
                    <h1 className="text-xl font-bold text-slate-800">Team Not Found</h1>
                    <p className="text-sm text-slate-500 mt-1 mb-6">
                        Tim dengan slug &quot;{teamSlug}&quot; tidak ditemukan pada daftar penilaian.
                    </p>
                    <Link
                        href={compId ? `/organization/competition/${compId}/score` : '/organization/competition'}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back to Score &amp; Feedback</span>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full bg-[#F8F9FF] py-10 font-sans text-slate-800">
            <div className="mx-auto max-w-7xl px-5 md:px-10 flex flex-col">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center text-sm text-slate-500 mb-2 flex-wrap">
                        <span>Dashboard</span>
                        <ChevronRight className="w-4 h-4 mx-1" />
                        <span>Competition Detail</span>
                        <ChevronRight className="w-4 h-4 mx-1" />
                        <Link href={`/organization/competition/${compId}/score`} className="hover:text-blue-600 transition-colors">
                            Score &amp; Feedback
                        </Link>
                        <ChevronRight className="w-4 h-4 mx-1" />
                        <span className="text-blue-600 font-medium">{team.teamName}</span>
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">{team.teamName}</h1>
                    <p className="text-slate-500 mt-1 text-sm">
                        Rincian skor dan feedback AI scoring untuk tim ini.
                    </p>
                </div>

                {/* Score Summary Card */}
                <div className="bg-white rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl border-2 text-2xl font-bold tabular-nums ${scoreColor(team.score)}`}>
                            {team.score}
                        </div>
                        <div>
                            <p className="text-xs font-bold text-blue-600 tracking-wider uppercase mb-0.5">
                                Final Score
                            </p>
                            <h2 className="text-lg font-bold text-slate-800">Skor Akhir Penilaian</h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Rata-rata tertimbang dari {team.criteria.length} kriteria penilaian.
                            </p>
                        </div>
                    </div>
                    <div className="w-full sm:w-64">
                        <div className="flex justify-between text-[11px] font-medium text-slate-400 mb-1.5">
                            <span>0</span>
                            <span>100</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                                className={`h-full rounded-full ${scoreBarColor(team.score)}`}
                                style={{ width: `${team.score}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Overall Feedback Card */}
                <div className="bg-white rounded-xl p-6 mt-6">
                    <p className="text-xs font-bold text-blue-600 tracking-wider uppercase mb-1">
                        Overall Feedback
                    </p>
                    <h2 className="text-lg font-bold text-slate-800 mb-3">Catatan Penilaian Juri</h2>
                    <div role="note" className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                        <MessageSquareText className="w-5 h-5 text-slate-400 mt-0.5 shrink-0" />
                        <p className="text-sm leading-relaxed text-slate-600">{team.feedback}</p>
                    </div>
                </div>

                {/* Criteria Breakdown Card */}
                <div className="bg-white rounded-xl p-6 mt-6">
                    <p className="text-xs font-bold text-blue-600 tracking-wider uppercase mb-1">
                        Criteria Breakdown
                    </p>
                    <h2 className="text-lg font-bold text-slate-800 mb-4">Rincian Skor per Kriteria</h2>

                    <div className="flex flex-col gap-3">
                        {team.criteria.map((criteria) => (
                            <div key={criteria.id} className="rounded-lg border border-slate-200 p-4 hover:bg-slate-50/60 transition-colors">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-sm text-slate-800">{criteria.name}</span>
                                        {criteria.weight > 0 && (
                                            <span className="text-[10px] font-semibold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                                                Weight {criteria.weight}%
                                            </span>
                                        )}
                                    </div>
                                    <span className={`inline-flex items-center justify-center min-w-12 px-2.5 py-1 rounded-lg border text-sm font-bold tabular-nums ${scoreColor(criteria.score)}`}>
                                        {criteria.score}
                                    </span>
                                </div>
                                <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden mb-2.5">
                                    <div
                                        className={`h-full rounded-full ${scoreBarColor(criteria.score)}`}
                                        style={{ width: `${criteria.score}%` }}
                                    />
                                </div>
                                <div className="flex items-start gap-2">
                                    <MessageSquareText className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                                    <p className="text-xs leading-relaxed text-slate-600">{criteria.feedback}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Back navigation */}
                <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                        href={compId ? `/organization/competition/${compId}/score` : '/organization/competition'}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back to Score &amp; Feedback</span>
                    </Link>
                    <Link
                        href={`/organization/competition/${compId}/winner`}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                        <Users className="w-3.5 h-3.5" />
                        <span>Go to Winner Page</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
