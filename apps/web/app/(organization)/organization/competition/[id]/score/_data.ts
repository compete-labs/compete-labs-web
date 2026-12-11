import type { ApiScoringCacheRow } from "@/lib/competitions-api"

export interface CriterionScore {
    id: string;
    name: string;
    weight: number;
    score: number;
    feedback: string;
}

export interface TeamScore {
    id: number;
    slug: string;
    teamName: string;
    score: number;
    feedback: string;
    criteria: CriterionScore[];
}

export function scoreColor(score: number): string {
    if (score >= 85) return "text-emerald-600 bg-emerald-50 border-emerald-200";
    if (score >= 70) return "text-blue-600 bg-blue-50 border-blue-200";
    return "text-amber-600 bg-amber-50 border-amber-200";
}

// Dummy data skor & feedback — sorted descending by score
export const DUMMY_SCORE_FEEDBACK: TeamScore[] = [
    {
        id: 1,
        slug: "nexus-vector",
        teamName: "Nexus Vector",
        score: 92,
        feedback: "Solusi sangat matang, arsitektur teknis jelas, dan penyampaian presentasi meyakinkan. Tema kompetisi dijawab dengan inovasi yang relevan.",
        criteria: [
            { id: "theme_relevance", name: "Relevansi dan Kesesuaian Tema", weight: 25, score: 95, feedback: "Solusi menjawab tantangan tema secara spesifik dan menunjukkan kesesuaian mendalam." },
            { id: "problem_validity", name: "Kejelasan Masalah dan Validitas Argumen", weight: 20, score: 90, feedback: "Masalah didukung data observasi dan wawancara pengguna yang kuat." },
            { id: "innovation", name: "Inovasi dan Keunggulan Solusi", weight: 25, score: 94, feedback: "Pendekatan inovatif dengan pembeda jelas dibanding solusi existing." },
            { id: "technical_feasibility", name: "Kelayakan Teknis dan Rencana Pengembangan", weight: 15, score: 88, feedback: "Arsitektur realistis dan pilihan teknologi tepat, roadmap terukur." },
            { id: "impact_metrics", name: "Dampak dan Metrik Keberhasilan", weight: 15, score: 90, feedback: "Target kuantitatif jelas dan metode evaluasi dampak terdefinisi." },
        ],
    },
    {
        id: 2,
        slug: "ecowarriors",
        teamName: "EcoWarriors",
        score: 87,
        feedback: "Masalah yang diangkat valid dan didukung data. Implementasi teknis realistis, namun dampak jangka panjang masih perlu diukur lebih detail.",
        criteria: [
            { id: "theme_relevance", name: "Relevansi dan Kesesuaian Tema", weight: 25, score: 90, feedback: "Sangat relevan dengan tantangan utama tema kompetisi." },
            { id: "problem_validity", name: "Kejelasan Masalah dan Validitas Argumen", weight: 20, score: 88, feedback: "Validitas masalah kuat dengan bukti lapangan yang relevan." },
            { id: "innovation", name: "Inovasi dan Keunggulan Solusi", weight: 25, score: 84, feedback: "Ada pembeda yang jelas, namun integrasi teknologi masih terbatas." },
            { id: "technical_feasibility", name: "Kelayakan Teknis dan Rencana Pengembangan", weight: 15, score: 85, feedback: "Rencana pengembangan realistis untuk skala awal." },
            { id: "impact_metrics", name: "Dampak dan Metrik Keberhasilan", weight: 15, score: 82, feedback: "Metrik dampak ada, namun target jangka panjang belum kuantitatif." },
        ],
    },
    {
        id: 3,
        slug: "blocksmith",
        teamName: "BlockSmith",
        score: 81,
        feedback: "Value proposition kuat dan demo berjalan baik. Perlu memperdalam analisis kelayakan biaya dan rencana pengembangan lanjutan.",
        criteria: [
            { id: "theme_relevance", name: "Relevansi dan Kesesuaian Tema", weight: 25, score: 85, feedback: "Relevan dengan tema, menjawab tantangan yang jelas." },
            { id: "problem_validity", name: "Kejelasan Masalah dan Validitas Argumen", weight: 20, score: 80, feedback: "Masalah dijelaskan baik namun bukti masih terbatas." },
            { id: "innovation", name: "Inovasi dan Keunggulan Solusi", weight: 25, score: 82, feedback: "Value proposition kuat, diferensiasi cukup jelas." },
            { id: "technical_feasibility", name: "Kelayakan Teknis dan Rencana Pengembangan", weight: 15, score: 78, feedback: "Rencana teknis cukup realistis, biaya operasional belum dianalisis." },
            { id: "impact_metrics", name: "Dampak dan Metrik Keberhasilan", weight: 15, score: 76, feedback: "Dampak terdefinisi, metrik keberhasilan belum terukur penuh." },
        ],
    },
    {
        id: 4,
        slug: "data-panthers",
        teamName: "Data Panthers",
        score: 76,
        feedback: "Ide menarik dengan target pengguna yang jelas. Dokumentasi teknis perlu diperlengkap agar solusi lebih mudah direplikasi.",
        criteria: [
            { id: "theme_relevance", name: "Relevansi dan Kesesuaian Tema", weight: 25, score: 80, feedback: "Berhubungan dengan tema dan menjawab tantangan utama." },
            { id: "problem_validity", name: "Kejelasan Masalah dan Validitas Argumen", weight: 20, score: 78, feedback: "Masalah jelas, dukungan bukti cukup memadai." },
            { id: "innovation", name: "Inovasi dan Keunggulan Solusi", weight: 25, score: 72, feedback: "Inovasi terbatas pada beberapa aspek pembeda." },
            { id: "technical_feasibility", name: "Kelayakan Teknis dan Rencana Pengembangan", weight: 15, score: 74, feedback: "Rencana teknis ada namun dokumentasi kurang lengkap." },
            { id: "impact_metrics", name: "Dampak dan Metrik Keberhasilan", weight: 15, score: 73, feedback: "Dampak dijelaskan, metrik belum terdefinisi dengan baik." },
        ],
    },
    {
        id: 5,
        slug: "chainreact",
        teamName: "ChainReact",
        score: 71,
        feedback: "Konsep dasar baik namun eksekusi belum optimal. Fokus pada validitas masalah dan bukti dampak untuk iterasi berikutnya.",
        criteria: [
            { id: "theme_relevance", name: "Relevansi dan Kesesuaian Tema", weight: 25, score: 75, feedback: "Relevan dengan tema, namun belum menyentuh tantangan spesifik." },
            { id: "problem_validity", name: "Kejelasan Masalah dan Validitas Argumen", weight: 20, score: 68, feedback: "Masalah berupa asumsi dengan bukti yang minim." },
            { id: "innovation", name: "Inovasi dan Keunggulan Solusi", weight: 25, score: 70, feedback: "Solusi cukup umum, keunggulan belum menonjol." },
            { id: "technical_feasibility", name: "Kelayakan Teknis dan Rencana Pengembangan", weight: 15, score: 72, feedback: "Ada rencana teknis, namun masih terdapat kekurangan signifikan." },
            { id: "impact_metrics", name: "Dampak dan Metrik Keberhasilan", weight: 15, score: 68, feedback: "Dampak masih berupa klaim umum tanpa target." },
        ],
    },
];

export function scoreBarColor(score: number): string {
    if (score >= 85) return "bg-emerald-500";
    if (score >= 70) return "bg-blue-500";
    return "bg-amber-500";
}

export function findTeamScore(slug: string | string[] | undefined): TeamScore | undefined {
    const normalized = Array.isArray(slug) ? slug[0] : slug;
    return DUMMY_SCORE_FEEDBACK.find((t) => t.slug === normalized);
}

/**
 * Ubah hasil API scoring_cache menjadi TeamScore untuk halaman penilaian.
 * `slug` memakai team.id (atau submission_project_id sebagai fallback) agar
 * bisa dipakai langsung di URL /score/[teamId].
 */
export function buildTeamScoresFromScoringCaches(
    rows: ApiScoringCacheRow[] | null | undefined,
): TeamScore[] {
    if (!Array.isArray(rows)) return []
    const mapCriterion = (
        criterion: NonNullable<NonNullable<ApiScoringCacheRow["result"]>["criteria"]>[number],
        index: number,
    ): CriterionScore => ({
        id: criterion.id,
        name: `Kriteria ${index + 1}`,
        weight: 0,
        score: Math.max(0, Math.min(100, (Number(criterion.level) || 0) * 25)),
        feedback: criterion.reasoning || "",
    })

    return rows
        .map((row, index) => {
            const score = Number(row.result?.final_score)
            if (!Number.isFinite(score)) return null
            const slug =
                row.submission_project?.team?.id ||
                row.submission_project?.team_id ||
                row.submission_project_id
            const teamName =
                row.submission_project?.team?.name ||
                row.submission_project?.title ||
                "Unknown Team"
            return {
                id: index + 1,
                slug,
                teamName,
                score: Math.round(score * 100) / 100,
                feedback: row.result?.overall_feedback || "-",
                criteria: (row.result?.criteria || []).map(mapCriterion),
            } as TeamScore
        })
        .filter((item): item is TeamScore => Boolean(item))
        .sort((a, b) => b.score - a.score)
        .map((item, index) => ({ ...item, id: index + 1 }))
}
