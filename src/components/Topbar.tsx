import { Mail, Search, LogIn } from "lucide-react";

type Props = {
  query: string;
  onQueryChange: (v: string) => void;
  userEmail?: string | null;
  onLoginClick?: () => void;
};

export default function Topbar({
  query,
  onQueryChange,
  userEmail,
  onLoginClick,
}: Props) {
  return (
    <header className="sticky top-0 z-30 w-full border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Mail className="h-6 w-6 text-emerald-600" />
          <span className="text-lg font-bold text-gray-800">
            Mail_TINASOFT
          </span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-xl mx-6">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Tìm kiếm thư: chủ đề, người gửi..."
              className="h-10 w-full rounded-full border border-slate-200 bg-white pl-9 pr-3 text-sm shadow-sm 
                         focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 outline-none transition"
            />
          </div>
        </div>

        {/* Login */}
        <div className="flex-shrink-0">
          {userEmail ? (
            <div className="rounded-full border border-slate-200 px-4 py-1 text-sm text-gray-700 bg-slate-50">
              {userEmail}
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white 
                         hover:bg-emerald-700 transition-colors"
            >
              <LogIn className="h-4 w-4" /> Đăng nhập
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
