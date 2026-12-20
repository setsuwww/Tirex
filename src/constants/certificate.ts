export interface certificateItem {
  id: string
  title: string;
  issuer: string;
  periode: string;
  description: string;
}

export const certificates = [
    {
        id: "cert-0",
        title: "Coming Soon",
        issuer: "Coming Soon",
        period: "00-00-0000 - 00-00-0000",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    },
    {
        id: "cert-1",
        title: "Siswa Tersertifikasi Gemini",
        issuer: "Google for Education",
        period: "27 Nov 2026 – 27 Nov 2029",
        description:
            "Karena telah menunjukan pengetahuan, keterampilan, dan kompetensi dasar yang diperlukan untuk menggunakan AI Google di lingkungan pendidikan.",
    },
    {
        id: "cert-2",
        title: "Belajar Dasar Manajemen Proyek",
        issuer: "Dicoding",
        period: "23 Jun 2026 – 23 Jun 2029",
        description:
            "Pengenalan peran manajer proyek, siklus proyek (inisiasi hingga penutupan), metodologi Waterfall, Agile, Lean, Six Sigma, serta struktur organisasi dan peran PMO.",
    },
    {
        id: "cert-3",
        title: "Foundational C# with Microsoft",
        issuer: "FreeCodeCamp & Microsoft",
        period: "18 Des 2026",
        description:
            "Sintaks dasar C#, console applications, logika pemrograman & control flow, manipulasi data variabel, pembuatan method, serta debugging aplikasi C#",
    },
];
