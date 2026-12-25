import React, { useCallback, useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import NumberFlow from "@number-flow/react";
import {
  GripVertical,
  Check,
  ArrowRight,
  RotateCcw,
  Copy,
  CheckCheck,
} from "lucide-react";
import { toast } from "sonner";
import { SERVICE_MODULES_DND } from "@/data/services";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

interface ModuleItem {
  id: string;
  label: string;
  days: number;
  cost: number;
  tag: string;
  selected: boolean;
}

const SEGMENT_COLORS = ["#4ED5F0", "#EF8263", "#CFCFCF", "#38B6D1", "#E06D4F"];

const buildInitialItems = (): ModuleItem[] =>
  SERVICE_MODULES_DND.map((m, i) => ({
    ...m,
    selected: i < 4,
  }));

const formatIDR = (amount: number) => `Rp${amount.toLocaleString("id-ID")}`;

interface RowContentProps {
  item: ModuleItem;
  priorityNumber: number | null;
  onToggle?: (id: string) => void;
  dragHandleProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  isOverlay?: boolean;
}

const ModuleRowContent: React.FC<RowContentProps> = ({
  item,
  priorityNumber,
  onToggle,
  dragHandleProps,
  isOverlay = false,
}) => (
  <div className="flex w-full items-center justify-between gap-3">
    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <button
        type="button"
        {...dragHandleProps}
        aria-label={`Drag to reorder ${item.label}`}
        className={cn(
          "touch-none rounded-md p-1 text-[#7D8798] transition hover:bg-white/5 hover:text-[#4ED5F0]",
          isOverlay
            ? "cursor-grabbing text-[#4ED5F0]"
            : "cursor-grab active:cursor-grabbing",
        )}
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <button
        type="button"
        aria-pressed={item.selected}
        aria-label={`Toggle ${item.label}`}
        onClick={() => onToggle?.(item.id)}
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition",
          item.selected
            ? "border-[#4ED5F0] bg-[#4ED5F0] text-[#14181F]"
            : "border-[#CFCFCF]/30 bg-transparent hover:border-[#4ED5F0]/60",
        )}
      >
        {item.selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
      </button>

      <span
        className={cn(
          "w-6 shrink-0 text-center font-mono text-[11px] tabular-nums",
          priorityNumber !== null ? "text-[#4ED5F0]" : "text-[#7D8798]/60",
        )}
      >
        {priorityNumber !== null
          ? String(priorityNumber).padStart(2, "0")
          : "—"}
      </span>

      <div className="min-w-0">
        <p
          className={cn(
            "truncate text-sm font-medium transition-colors",
            item.selected ? "text-[#F1F3F5]" : "text-[#9BA4B5]",
          )}
        >
          {item.label}
        </p>
        <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#8E98A8] tabular-nums">
          <span>{item.days}d</span>
          <span className="text-white/20">•</span>
          <span className="truncate">{item.tag}</span>
        </p>
      </div>
    </div>

    <span
      className={cn(
        "shrink-0 font-mono text-xs tabular-nums",
        item.selected ? "text-[#CFCFCF]" : "text-[#7D8798]",
      )}
    >
      {formatIDR(item.cost)}
    </span>
  </div>
);

const SortableRow: React.FC<{
  item: ModuleItem;
  priorityNumber: number | null;
  onToggle: (id: string) => void;
}> = ({ item, priorityNumber, onToggle }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "relative flex items-center rounded-xl border-l-2 px-3 py-3 transition-colors sm:px-3.5",
        isDragging
          ? "border-dashed border-l-[#4ED5F0] bg-[#14181F]/60 opacity-35 ring-1 ring-dashed ring-[#4ED5F0]/45"
          : item.selected
            ? "border-l-[#4ED5F0] bg-[#1B222D] hover:bg-[#1F2734]"
            : "border-l-transparent bg-[#151A22]/75 opacity-70 hover:opacity-95",
      )}
    >
      <ModuleRowContent
        item={item}
        priorityNumber={priorityNumber}
        onToggle={onToggle}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  );
};

export const SprintPriorityBoard: React.FC = () => {
  const { lang, t } = useLanguage();
  const defaultItems = useMemo(() => buildInitialItems(), []);
  const [items, setItems] = useState<ModuleItem[]>(defaultItems);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // activationConstraint mencegah drag tidak sengaja saat user tap/klik cepat
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const isDirty = useMemo(
    () =>
      items.some(
        (it, idx) =>
          it.id !== defaultItems[idx]?.id ||
          it.selected !== defaultItems[idx]?.selected,
      ),
    [items, defaultItems],
  );

  const priorityMap = useMemo(() => {
    const map = new Map<string, number>();
    let rank = 1;
    for (const it of items) {
      if (it.selected) {
        map.set(it.id, rank++);
      }
    }
    return map;
  }, [items]);

  const summary = useMemo(() => {
    const selected = items.filter((i) => i.selected);
    const totalDays = selected.reduce((acc, i) => acc + i.days, 0);
    const totalCost = selected.reduce((acc, i) => acc + i.cost, 0);
    const estWeeks = Math.max(1, Math.ceil(totalDays / 5));
    return { selected, totalDays, totalCost, estWeeks };
  }, [items]);

  const activeItem = activeId
    ? (items.find((i) => i.id === activeId) ?? null)
    : null;

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  }, []);

  const handleDragCancel = useCallback(() => {
    setActiveId(null);
  }, []);

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIdx = items.findIndex((i) => i.id === active.id);
    const newIdx = items.findIndex((i) => i.id === over.id);
    if (oldIdx === -1 || newIdx === -1) return;

    const moved = items[oldIdx];
    setItems((prev) => arrayMove(prev, oldIdx, newIdx));

    toast.success(
      t("Sprint priority updated", "Urutan prioritas sprint diperbarui"),
      {
        description: `${moved.label} (#${oldIdx + 1} -> #${newIdx + 1})`,
      },
    );
  };

  const toggleItem = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, selected: !it.selected } : it)),
    );
  }, []);

  const selectAll = () => {
    setItems((prev) => prev.map((it) => ({ ...it, selected: true })));
  };

  const clearAll = () => {
    setItems((prev) => prev.map((it) => ({ ...it, selected: false })));
  };

  const resetBoard = () => {
    setItems(defaultItems);
    toast.info(
      t(
        "Scope reset to default sprint",
        "Ruang lingkup dikembalikan ke default",
      ),
    );
  };

  const buildBriefMessage = () => {
    const listText = summary.selected
      .map((s, idx) => `${idx + 1}. ${s.label} (~${s.days}d)`)
      .join("\n");

    if (lang === "en") {
      return `Hi Kelarin Consulting! I put together a sprint priority brief:\n\n${listText}\n\nEstimated duration: ~${summary.totalDays} working days (~${summary.estWeeks} wk)\nEstimated investment: ${formatIDR(summary.totalCost)}\n\nCan we schedule a discovery call?`;
    }

    return `Halo Kelarin Consulting! Saya menyusun prioritas sprint website:\n\n${listText}\n\nEstimasi durasi: ~${summary.totalDays} hari kerja (~${summary.estWeeks} minggu)\nEstimasi budget: ${formatIDR(summary.totalCost)}\n\nBoleh jadwalkan diskusi?`;
  };

  const handleCopyBrief = async () => {
    if (summary.selected.length === 0) return;
    try {
      await navigator.clipboard.writeText(buildBriefMessage());
      setCopied(true);
      toast.success(
        t("Sprint brief copied to clipboard", "Brief sprint berhasil disalin"),
      );
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error(
        t("Could not copy automatically", "Gagal menyalin secara otomatis"),
      );
    }
  };

  const handleSendBrief = () => {
    if (summary.selected.length === 0) return;
    window.open(
      buildWhatsAppUrl(buildBriefMessage()),
      "_blank",
      "noopener,noreferrer",
    );
    toast.success(
      t(
        "Opening WhatsApp with your sprint brief...",
        "Membuka WhatsApp dengan ringkasan sprint Anda...",
      ),
    );
  };

  const allSelected =
    items.length > 0 && summary.selected.length === items.length;

  return (
    <div className="rounded-3xl bg-[#181E27] p-5 ring-1 ring-white/[0.08] sm:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <Badge variant="coral" className="mb-3 uppercase">
            {t(
              "Interactive Sprint Builder • Drag & Drop",
              "Penyusun Sprint Interaktif • Drag & Drop",
            )}
          </Badge>
          <h3 className="text-xl font-bold tracking-tight text-[#F1F3F5] sm:text-2xl">
            {t(
              "Prioritize Your Build Modules",
              "Susun Prioritas Modul Proyek Anda",
            )}
          </h3>
          <p className="mt-1.5 max-w-xl text-sm text-[#9BA4B5]">
            {t(
              "Drag modules to rank sprint order, toggle what you need, then copy or send the brief straight to WhatsApp.",
              "Geser modul untuk mengatur urutan pengerjaan, aktif/nonaktifkan sesuai kebutuhan, lalu salin atau kirim langsung ke WhatsApp.",
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={allSelected ? clearAll : selectAll}
            className="rounded-full bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-[#CFCFCF] transition hover:bg-white/10 hover:text-white"
          >
            {allSelected
              ? t("Clear all", "Kosongkan")
              : t("Select all", "Pilih semua")}
          </button>
          <Button
            variant="ghost"
            size="sm"
            disabled={!isDirty}
            onClick={resetBoard}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left: Sortable List */}
        <div className="lg:col-span-8">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragCancel={handleDragCancel}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={items.map((i) => i.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                {items.map((item) => (
                  <SortableRow
                    key={item.id}
                    item={item}
                    priorityNumber={priorityMap.get(item.id) ?? null}
                    onToggle={toggleItem}
                  />
                ))}
              </div>
            </SortableContext>

            <DragOverlay
              dropAnimation={{
                duration: 200,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {activeItem && (
                <div className="flex items-center rounded-xl border-l-2 border-l-[#4ED5F0] bg-[#212B3A] px-3 py-3 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.65)] ring-1 ring-[#4ED5F0]/55 sm:px-3.5">
                  <ModuleRowContent
                    item={activeItem}
                    priorityNumber={priorityMap.get(activeItem.id) ?? null}
                    isOverlay
                  />
                </div>
              )}
            </DragOverlay>
          </DndContext>
        </div>

        {/* Right: Sticky Summary */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#12171F] p-5 ring-1 ring-[#4ED5F0]/20 lg:sticky lg:top-24 lg:col-span-4">
          <div className="space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8E98A8]">
                {t("Estimated Investment", "Estimasi Investasi")}
              </p>
              <div className="mt-1 text-3xl font-bold tracking-tight text-[#4ED5F0] tabular-nums">
                <NumberFlow
                  value={summary.totalCost}
                  locales="id-ID"
                  format={{
                    style: "currency",
                    currency: "IDR",
                    maximumFractionDigits: 0,
                  }}
                />
              </div>
              <p className="mt-1 text-[11px] text-[#7D8798]">
                {t(
                  "Final quote confirmed after discovery call.",
                  "Penawaran final dikonfirmasi setelah diskusi awal.",
                )}
              </p>
            </div>

            {/* Proportional Sprint Duration Bar */}
            <div>
              <div className="mb-2 flex items-center justify-between text-[11px] text-[#8E98A8]">
                <span>{t("Sprint Allocation", "Alokasi Sprint")}</span>
                <span className="font-mono text-[#CFCFCF] tabular-nums">
                  {summary.selected.length > 0
                    ? `~${summary.estWeeks} ${lang === "en" ? "wk" : "mgg"}`
                    : "0"}
                </span>
              </div>
              <div className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-white/[0.06]">
                {summary.selected.map((mod, idx) => (
                  <div
                    key={mod.id}
                    title={`${mod.label} (${mod.days}d)`}
                    style={{
                      width: `${(mod.days / Math.max(1, summary.totalDays)) * 100}%`,
                      backgroundColor:
                        SEGMENT_COLORS[idx % SEGMENT_COLORS.length],
                    }}
                    className="h-full transition-[width] duration-300 first:rounded-l-full last:rounded-r-full"
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-white/10 border-y border-white/10 py-3">
              <div className="pr-3">
                <p className="text-[11px] uppercase text-[#8E98A8]">
                  {t("Duration", "Durasi")}
                </p>
                <p className="mt-0.5 text-xl font-bold text-[#F1F3F5] tabular-nums">
                  <NumberFlow value={summary.totalDays} suffix="d" />
                </p>
              </div>
              <div className="pl-4">
                <p className="text-[11px] uppercase text-[#8E98A8]">
                  {t("Modules", "Modul")}
                </p>
                <p className="mt-0.5 text-xl font-bold text-[#EF8263] tabular-nums">
                  <NumberFlow
                    value={summary.selected.length}
                    suffix={`/${items.length}`}
                  />
                </p>
              </div>
            </div>

            {/* Active Queue Preview */}
            {summary.selected.length > 0 ? (
              <div className="space-y-1.5">
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#7D8798]">
                  {t("Build Order", "Urutan Pengerjaan")}
                </p>
                <ul className="space-y-1">
                  {summary.selected.slice(0, 4).map((mod, idx) => (
                    <li
                      key={mod.id}
                      className="flex items-center justify-between gap-2 text-xs text-[#CFCFCF]"
                    >
                      <span className="truncate">
                        <span className="mr-1.5 font-mono text-[10.5px] text-[#4ED5F0] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {mod.label}
                      </span>
                      <span className="shrink-0 font-mono text-[10.5px] text-[#7D8798] tabular-nums">
                        {mod.days}d
                      </span>
                    </li>
                  ))}
                  {summary.selected.length > 4 && (
                    <li className="text-[11px] text-[#7D8798]">
                      +{summary.selected.length - 4}{" "}
                      {t("more modules", "modul lainnya")}
                    </li>
                  )}
                </ul>
              </div>
            ) : (
              <p className="rounded-xl bg-white/[0.03] px-3 py-3 text-center text-xs text-[#7D8798]">
                {t(
                  "Select at least 1 module to calculate your sprint.",
                  "Pilih minimal 1 modul untuk menghitung estimasi.",
                )}
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-2">
            <Button
              variant="cyan"
              size="lg"
              className="w-full"
              disabled={summary.selected.length === 0}
              onClick={handleSendBrief}
            >
              {t("Send Brief via WhatsApp", "Kirim Brief via WhatsApp")}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <button
              type="button"
              disabled={summary.selected.length === 0}
              onClick={handleCopyBrief}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-white/[0.05] text-xs font-semibold text-[#CFCFCF] transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {copied ? (
                <>
                  <CheckCheck className="h-3.5 w-3.5 text-[#4ED5F0]" />
                  {t("Copied", "Tersalin")}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {t("Copy Brief Text", "Salin Teks Brief")}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
