import React, { useState } from 'react';
import { Check, Plus, Trash2, User, X } from 'lucide-react';
import { AvatarTheme, GradeLevel, StudentProfile } from '../types/learning';

interface ProfileModalProps {
  open: boolean;
  students: StudentProfile[];
  activeStudentId: string;
  onSelectStudent: (id: string) => void;
  onAddStudent: (name: string, grade: GradeLevel, theme: AvatarTheme) => void;
  onUpdateGrade: (id: string, grade: GradeLevel) => void;
  onDeleteStudent: (id: string) => void;
  onClose: () => void;
}

const THEME_CLASSES: Record<AvatarTheme, string> = {
  sky: 'bg-sky-600 text-white',
  emerald: 'bg-emerald-600 text-white',
  amber: 'bg-amber-500 text-white',
  rose: 'bg-rose-600 text-white',
};

export function ProfileModal({
  open,
  students,
  activeStudentId,
  onSelectStudent,
  onAddStudent,
  onUpdateGrade,
  onDeleteStudent,
  onClose,
}: ProfileModalProps) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState<GradeLevel>(1);
  const [theme, setTheme] = useState<AvatarTheme>('sky');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddStudent(name.trim(), grade, theme);
    setName('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <h2 id="profile-modal-title" className="font-display text-xl font-bold text-slate-900">
              Profil Siswa
            </h2>
            <p className="text-xs text-slate-500">
              Pilih siswa aktif atau tambah profil baru. Data tersimpan otomatis di browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela profil"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {students.map((stu) => {
            const isActive = stu.id === activeStudentId;
            return (
              <div
                key={stu.id}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${
                  isActive ? 'border-sky-600 bg-sky-50/60' : 'border-slate-200 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectStudent(stu.id);
                    onClose();
                  }}
                  className="flex flex-1 items-center gap-3 text-left min-h-[44px]"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold ${
                      THEME_CLASSES[stu.avatarTheme]
                    }`}
                  >
                    {stu.name.charAt(0).toUpperCase() || <User className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 font-semibold text-slate-900">
                      <span>{stu.name}</span>
                      {isActive && <Check className="h-4 w-4 text-sky-600" aria-hidden="true" />}
                    </div>
                    <div className="text-xs text-slate-500 tabular-nums">
                      Kelas {stu.grade} SD · {stu.totalStars} bintang · {stu.history.length} sesi
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-2">
                  <select
                    aria-label={`Ubah kelas untuk ${stu.name}`}
                    value={stu.grade}
                    onChange={(e) => onUpdateGrade(stu.id, Number(e.target.value) as GradeLevel)}
                    className="min-h-[38px] rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700"
                  >
                    <option value={1}>Kelas 1</option>
                    <option value={2}>Kelas 2</option>
                    <option value={3}>Kelas 3</option>
                  </select>
                  {students.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteStudent(stu.id)}
                      aria-label={`Hapus profil ${stu.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4 border-t border-slate-200 pt-5">
          <h3 className="font-display text-base font-bold text-slate-900">
            Tambah Siswa Baru
          </h3>
          <div>
            <label htmlFor="new-student-name" className="block text-xs font-semibold text-slate-700">
              Nama Siswa
            </label>
            <input
              id="new-student-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Siti atau Dimas"
              maxLength={32}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="new-student-grade" className="block text-xs font-semibold text-slate-700">
                Tingkat Kelas
              </label>
              <select
                id="new-student-grade"
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value) as GradeLevel)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800"
              >
                <option value={1}>Kelas 1 SD</option>
                <option value={2}>Kelas 2 SD</option>
                <option value={3}>Kelas 3 SD</option>
              </select>
            </div>
            <div>
              <span className="block text-xs font-semibold text-slate-700">Warna Profil</span>
              <div className="mt-1.5 flex min-h-[44px] items-center gap-2">
                {(['sky', 'emerald', 'amber', 'rose'] as AvatarTheme[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-label={`Warna ${t}`}
                    onClick={() => setTheme(t)}
                    className={`h-8 w-8 rounded-lg ${THEME_CLASSES[t]} ${
                      theme === t ? 'ring-2 ring-slate-900 ring-offset-2' : 'opacity-70 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={!name.trim()}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Simpan Profil Siswa</span>
          </button>
        </form>
      </div>
    </div>
  );
}
