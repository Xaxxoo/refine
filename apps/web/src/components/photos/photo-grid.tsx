"use client";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Image from "next/image";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Photo } from "@/data/types";

function SortablePhoto({ photo }: { photo: Photo }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: photo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : "auto" as const,
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "relative aspect-[3/4] rounded-photo-thumb overflow-hidden bg-lamp-surface-3",
        isDragging && "elevation-3"
      )}
    >
      <Image
        src={photo.url}
        alt={photo.alt}
        fill
        className={cn(
          "object-cover",
          (photo.status === "pending" || photo.status === "rejected") && "blur-[28px]"
        )}
        sizes="33vw"
      />
      {photo.status === "pending" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-caption text-lamp-text-2">Reviewing</span>
        </div>
      )}
      {photo.status === "rejected" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-lamp-hibiscus/20">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-lamp-hibiscus mb-0.5">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="text-caption text-lamp-hibiscus">Rejected</span>
        </div>
      )}
    </div>
  );
}

interface PhotoGridProps {
  photos: Photo[];
  onReorder: (photos: Photo[]) => void;
  onAddPhoto?: () => void;
  maxPhotos?: number;
}

export function PhotoGrid({
  photos,
  onReorder,
  onAddPhoto,
  maxPhotos = 6,
}: PhotoGridProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = photos.findIndex((p) => p.id === active.id);
    const newIndex = photos.findIndex((p) => p.id === over.id);
    const updated = [...photos];
    const [moved] = updated.splice(oldIndex, 1);
    updated.splice(newIndex, 0, moved);
    onReorder(updated.map((p, i) => ({ ...p, order: i })));
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={photos.map((p) => p.id)} strategy={rectSortingStrategy}>
        <div className="grid grid-cols-3 gap-2">
          {photos.map((photo) => (
            <SortablePhoto key={photo.id} photo={photo} />
          ))}
          {photos.length < maxPhotos && (
            <button
              onClick={onAddPhoto}
              className="aspect-[3/4] rounded-photo-thumb border-2 border-dashed border-lamp-line flex flex-col items-center justify-center gap-1 text-lamp-text-3"
              aria-label="Add photo"
            >
              <Plus size={24} strokeWidth={1.5} />
              <span className="text-caption">Add</span>
            </button>
          )}
        </div>
      </SortableContext>
    </DndContext>
  );
}
