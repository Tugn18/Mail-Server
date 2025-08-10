import { Paperclip, ChevronDown, Filter } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Sort = "newest" | "oldest";

type Props = {
  onlyUnread: boolean;
  onToggleUnread: () => void;
  onlyHasAttachments: boolean;
  onToggleAttachments: () => void;
  sort: Sort;
  onChangeSort: (s: Sort) => void;
};

export default function FiltersBar({
  onlyUnread,
  onToggleUnread,
  onlyHasAttachments,
  onToggleAttachments,
  sort,
  onChangeSort,
}: Props) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const chip =
    "inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium shadow-sm transition-colors";

  const activeChip =
    "border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {/* Bộ lọc */}
      <button className={`${chip} hover:bg-slate-50`}>
        <Filter className="h-4 w-4" /> Bộ lọc
      </button>

      {/* Các nút lọc */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleUnread}
          className={`${chip} ${
            onlyUnread ? activeChip : "hover:bg-slate-50"
          }`}
        >
          Chưa đọc
        </button>

        <button
          onClick={onToggleAttachments}
          className={`${chip} ${
            onlyHasAttachments ? activeChip : "hover:bg-slate-50"
          }`}
        >
          <Paperclip className="h-4 w-4" /> Có tệp đính kèm
        </button>

        {/* Dropdown Sắp xếp */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpen((v) => !v)}
            className={`${chip} hover:bg-slate-50`}
          >
            Sắp xếp <ChevronDown className="h-4 w-4" />
          </button>
          {open && (
            <div className="absolute right-0 z-20 mt-2 w-40 rounded-md border bg-white py-1 text-sm shadow-lg">
              <button
                className={`block w-full px-3 py-2 text-left hover:bg-slate-100 ${
                  sort === "newest" ? "font-semibold text-emerald-600" : ""
                }`}
                onClick={() => {
                  onChangeSort("newest");
                  setOpen(false);
                }}
              >
                Mới nhất
              </button>
              <button
                className={`block w-full px-3 py-2 text-left hover:bg-slate-100 ${
                  sort === "oldest" ? "font-semibold text-emerald-600" : ""
                }`}
                onClick={() => {
                  onChangeSort("oldest");
                  setOpen(false);
                }}
              >
                Cũ nhất
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
