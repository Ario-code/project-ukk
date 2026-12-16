"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import {
  BookOpenText,
  ClipboardCheck,
  FileUp,
  LayoutGrid,
  LogOut,
  UserCircle2,
  type LucideIcon,
} from "lucide-react";

type StudentShellProps = {
  active: "dashboard" | "materi" | "assessment" | "upload";
  children: ReactNode;
};

type NavItem = { key: StudentShellProps["active"]; icon: LucideIcon; label: string; href: string };

const navigation: NavItem[] = [
  { key: "dashboard", icon: LayoutGrid, label: "Dashboard", href: "/student" },
  { key: "materi", icon: BookOpenText, label: "Materi", href: "/student/materi" },
  { key: "assessment", icon: ClipboardCheck, label: "Assessment", href: "/student/assessment" },
  { key: "upload", icon: FileUp, label: "Upload Project & Tugas", href: "/student/upload" },
];

export default function StudentShell({ active, children }: StudentShellProps) {
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState<{
    name: string;
    email: string;
    role: string;
  } | null>(null);
  const [profile, setProfile] = useState<{
    nis: string | null;
    className: string | null;
    major: string | null;
    homeroomTeacher: string | null;
  } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.success) return;
        setUser(d.user);
        setProfile(d.profile);
      })
      .catch(() => {});
  }, []);

  const initials = (user?.name ?? "U")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  function handleLogout() {
    document.cookie = "token=; Max-Age=0; path=/";
    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-[#ebedf1] text-[#353536]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="group flex w-full shrink-0 flex-col border-b border-[#d4d8df] bg-white transition-[width] duration-200 lg:sticky lg:top-0 lg:min-h-screen lg:w-[72px] lg:border-b-0 lg:border-r lg:hover:w-[250px]">
          <div className="flex items-center justify-center gap-3 overflow-hidden px-5 py-4 lg:px-4 lg:py-7 lg:group-hover:justify-start">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ebedf1] text-[#353536]"><UserCircle2 size={21} /></span>
            <div className="overflow-hidden whitespace-nowrap opacity-100 transition-opacity lg:max-w-0 lg:opacity-0 lg:group-hover:max-w-[180px] lg:group-hover:opacity-100"><p className="truncate text-sm font-bold tracking-tight">Kelasin</p><p className="mt-1 text-[11px] text-[#706f70]">portal murid</p></div>
          </div>

          <nav aria-label="Navigasi murid" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:w-full lg:flex-col lg:overflow-visible">
            {navigation.map(({ key, icon: Icon, label, href }) => (
              <Link
                aria-current={active === key ? "page" : undefined}
                key={key}
                href={href}
                title={label}
                className={`flex min-w-max items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition lg:min-w-0 lg:w-full lg:justify-center lg:group-hover:justify-start ${
                  active === key
                    ? "bg-[#ebedf1] text-[#353536]"
                    : "text-[#706f70] hover:bg-[#ebedf1] hover:text-[#353536]"
                }`}
              >
                <Icon size={17} strokeWidth={2} />
                <span className="overflow-hidden whitespace-nowrap opacity-100 transition-opacity lg:max-w-0 lg:opacity-0 lg:group-hover:max-w-[180px] lg:group-hover:opacity-100">{label}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-auto hidden overflow-hidden whitespace-nowrap px-6 pb-6 pt-10 text-[11px] text-[#acadb1] opacity-0 transition-opacity lg:block lg:group-hover:opacity-100">Portal Manajemen Sekolah</div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="relative flex min-h-16 items-center justify-between border-b border-[#d4d8df] bg-white px-4 sm:px-7">
            <div><p className="text-[11px] font-medium text-[#706f70]">Akademik Sekolah / Murid</p><p className="mt-1 text-sm font-semibold text-[#353536]">{navigation.find((item) => item.key === active)?.label}</p></div>
            <div className="flex items-center gap-3">
              <div className="hidden text-right leading-tight sm:block"><p className="text-xs font-semibold">{user?.name ?? "..."}</p><p className="mt-1 text-[10px] text-[#706f70]">Murid</p></div>
              <button type="button" onClick={() => setProfileOpen((open) => !open)} aria-expanded={profileOpen} aria-label="Buka profil murid" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ebedf1] text-xs font-bold text-[#353536] ring-offset-2 transition hover:ring-2 hover:ring-[#d4d8df]">{initials}</button>
              {profileOpen && (
                <div className="absolute right-16 top-[58px] z-50 w-[280px] rounded-lg border border-[#d4d8df] bg-white p-4 shadow-[0_16px_40px_rgba(53,53,54,0.16)]">
                  <div className="border-b border-[#ebedf1] pb-3"><p className="text-sm font-bold text-[#353536]">{user?.name ?? "Murid"}</p><p className="mt-1 text-xs text-[#706f70]">Murid</p></div>
                  <dl className="mt-3 space-y-2.5 text-xs">
                    <div className="flex items-start justify-between gap-4"><dt className="text-[#706f70]">Email</dt><dd className="max-w-[170px] break-all text-right font-semibold text-[#353536]">{user?.email ?? "-"}</dd></div>
                    {profile?.nis && <div className="flex justify-between gap-4"><dt className="text-[#706f70]">NIS</dt><dd className="font-semibold text-[#353536]">{profile.nis}</dd></div>}
                    <div className="flex justify-between gap-4"><dt className="text-[#706f70]">Kelas</dt><dd className="font-semibold text-[#353536]">{profile?.className ?? "-"}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-[#706f70]">Jurusan</dt><dd className="font-semibold text-[#353536]">{profile?.major ?? "-"}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-[#706f70]">Wali kelas</dt><dd className="text-right font-semibold text-[#353536]">{profile?.homeroomTeacher ?? "-"}</dd></div>
                  </dl>
                </div>
              )}
              <span className="h-7 border-l border-[#d4d8df]" />
              <button type="button" onClick={handleLogout} aria-label="Keluar" title="Keluar" className="flex h-9 w-9 items-center justify-center rounded-lg text-[#706f70] hover:bg-[#ebedf1] hover:text-[#080808]"><LogOut size={17} /></button>
            </div>
          </header>

          <div className="px-4 py-6 sm:px-7 sm:py-8 lg:px-9">{children}</div>
        </div>
      </div>
    </main>
  );
}