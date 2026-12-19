import { useEffect, useState } from 'react';

export interface SavedNote {
  id: string;
  title: string;
  content: string;
  pinned: boolean;
  updatedAt: string;
}

const NOTES_STORAGE_KEY = 'pico_notepad_notes_v1';
const DRAFT_STORAGE_KEY = 'pico_notepad_draft_v1';

export function loadSavedNotes(): SavedNote[] {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedNote[]) : [];
  } catch {
    return [];
  }
}

function loadDraft(): { activeId: string | null; title: string; content: string } {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return { activeId: null, title: '', content: '' };
    const parsed = JSON.parse(raw) as {
      activeId?: string | null;
      title?: string;
      content?: string;
    };
    return {
      activeId: parsed.activeId ?? null,
      title: typeof parsed.title === 'string' ? parsed.title : '',
      content: typeof parsed.content === 'string' ? parsed.content : '',
    };
  } catch {
    return { activeId: null, title: '', content: '' };
  }
}

interface PixelNotepadProps {
  onNotesCountChange?: (count: number) => void;
}

/**
 * 8-Bit PICO-8 Notepad embedded inside the Tasks tab (keeps the bottom nav bar uncluttered).
 * Supports creating, editing, pinning, exporting (.txt), and saving unlimited notes locally.
 */
export default function PixelNotepad({ onNotesCountChange }: PixelNotepadProps) {
  const [notes, setNotes] = useState<SavedNote[]>(() => loadSavedNotes());
  const initialDraft = loadDraft();
  const [activeNoteId, setActiveNoteId] = useState<string | null>(
    initialDraft.activeId,
  );
  const [title, setTitle] = useState<string>(initialDraft.title);
  const [content, setContent] = useState<string>(initialDraft.content);
  const [feedback, setFeedback] = useState<string>('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
    onNotesCountChange?.(notes.length);
  }, [notes, onNotesCountChange]);

  useEffect(() => {
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({ activeId: activeNoteId, title, content }),
      );
    } catch {
      // Ignore storage errors
    }
  }, [activeNoteId, title, content]);

  function handleSaveNote() {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle && !cleanContent) {
      setFeedback('Write a title or some notes before saving!');
      return;
    }

    const finalTitle =
      cleanTitle || cleanContent.split('\n')[0].slice(0, 28) || 'Untitled Note';
    const nowLabel = new Date().toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    if (activeNoteId && notes.some((n) => n.id === activeNoteId)) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === activeNoteId
            ? {
                ...n,
                title: finalTitle,
                content,
                updatedAt: nowLabel,
              }
            : n,
        ),
      );
      setTitle(finalTitle);
      setFeedback(`Updated "${finalTitle}" (${nowLabel})`);
    } else {
      const newId = `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const created: SavedNote = {
        id: newId,
        title: finalTitle,
        content,
        pinned: false,
        updatedAt: nowLabel,
      };
      setNotes((prev) => [created, ...prev]);
      setActiveNoteId(newId);
      setTitle(finalTitle);
      setFeedback(`Saved "${finalTitle}"!`);
    }
  }

  function handleNewNote() {
    setActiveNoteId(null);
    setTitle('');
    setContent('');
    setConfirmDeleteId(null);
    setFeedback('Started a blank note.');
  }

  function handleOpenNote(note: SavedNote) {
    setActiveNoteId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setConfirmDeleteId(null);
    setFeedback(`Opened "${note.title}".`);
  }

  function handleTogglePin(id: string) {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)),
    );
  }

  function handleDeleteNote(id: string) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (activeNoteId === id) {
      setActiveNoteId(null);
      setTitle('');
      setContent('');
    }
    setConfirmDeleteId(null);
    setFeedback('Deleted note.');
  }

  function handleExportTxt() {
    const cleanTitle = (title.trim() || 'picotask-note')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-');
    const fullText = `${title.trim() || 'Untitled Note'}\n${'='.repeat(24)}\n\n${content}`;
    const blob = new Blob([fullText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${cleanTitle}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 3000);
    setFeedback(`Exported ${cleanTitle}.txt!`);
  }

  const sortedNotes = [...notes].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return 0;
  });

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0;

  return (
    <div className="space-y-4">
      {/* 1. Notepad Editor Card */}
      <section className="pixel-card p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-pico-navy pb-2">
          <div>
            <h2 className="font-heading text-xs sm:text-sm text-pico-navy uppercase">
              Pixel Notepad
            </h2>
            <p className="text-xs text-pico-gray">
              {activeNoteId ? 'Editing saved note' : 'New note'} // {wordCount}{' '}
              {wordCount === 1 ? 'word' : 'words'}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleNewNote}
              className="pixel-btn min-h-9 px-2.5 py-1 bg-pico-peach text-pico-navy font-heading text-[8px] uppercase"
            >
              + New
            </button>
            <button
              type="button"
              onClick={handleSaveNote}
              className="pixel-btn min-h-9 px-3 py-1 bg-pico-green text-pico-cream font-heading text-[8px] uppercase"
            >
              [Save Note]
            </button>
          </div>
        </div>

        {/* Title Input */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title (e.g. Study Notes, Ideas...)"
          maxLength={60}
          aria-label="Note title"
          className="pixel-input w-full px-3 py-2 text-sm sm:text-base font-bold text-pico-navy placeholder:text-pico-gray"
        />

        {/* Notepad Body Textarea */}
        <textarea
          rows={7}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Type your notes, reminders, class summaries, or checklists here..."
          aria-label="Note content"
          className="pixel-input w-full px-3 py-2.5 text-sm sm:text-base text-pico-navy placeholder:text-pico-gray leading-relaxed resize-y"
        />

        {/* Footer Strip: Feedback + .txt Export */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="h-5 flex items-center overflow-hidden flex-1 min-w-0">
            {feedback ? (
              <p className="text-xs font-bold text-pico-navy truncate">
                &gt; {feedback}
              </p>
            ) : (
              <p className="text-xs text-pico-gray truncate">
                Draft auto-persists — tap [Save Note] to store in your notebook.
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={!title.trim() && !content.trim()}
            onClick={handleExportTxt}
            className="pixel-btn min-h-8 px-2.5 py-1 bg-pico-cream text-pico-navy font-heading text-[7px] uppercase disabled:opacity-40 shrink-0"
          >
            Export .txt
          </button>
        </div>
      </section>

      {/* 2. Saved Notes List */}
      <section className="pixel-card-peach p-3.5 sm:p-4 space-y-2.5">
        <div className="flex items-center justify-between border-b-2 border-pico-navy pb-2">
          <h3 className="font-heading text-[10px] sm:text-xs text-pico-navy uppercase">
            Saved Notes
          </h3>
          <span className="bg-pico-navy text-pico-cream px-2 py-0.5 font-heading text-[8px] uppercase tabular-nums">
            {notes.length} {notes.length === 1 ? 'Note' : 'Notes'}
          </span>
        </div>

        {sortedNotes.length === 0 ? (
          <div className="bg-pico-cream border-2 border-pico-navy p-4 text-center space-y-1">
            <p className="font-heading text-[8px] uppercase text-pico-navy">
              Notebook Empty
            </p>
            <p className="text-xs sm:text-sm text-pico-gray">
              Write above and press <strong>[Save Note]</strong> to keep notes here offline.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {sortedNotes.map((note) => {
              const isOpen = activeNoteId === note.id;
              const isConfirming = confirmDeleteId === note.id;
              return (
                <article
                  key={note.id}
                  className={`border-2 border-pico-navy p-2.5 space-y-1.5 ${
                    isOpen ? 'bg-pico-blue/25' : 'bg-pico-cream'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenNote(note)}
                      className="text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5">
                        {note.pinned && (
                          <span className="bg-pico-orange border border-pico-navy px-1 py-0.5 font-heading text-[6px] uppercase text-pico-navy shrink-0">
                            Pin
                          </span>
                        )}
                        <h4 className="font-heading text-[9px] sm:text-[10px] text-pico-navy uppercase truncate">
                          {note.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-pico-gray line-clamp-2 mt-0.5">
                        {note.content || '(Empty note)'}
                      </p>
                      <span className="text-[11px] text-pico-gray/80 block mt-0.5">
                        Saved: {note.updatedAt}
                      </span>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleTogglePin(note.id)}
                        title={note.pinned ? 'Unpin note' : 'Pin note to top'}
                        className={`pixel-btn min-h-8 px-2 py-1 font-heading text-[7px] uppercase ${
                          note.pinned
                            ? 'bg-pico-orange text-pico-navy'
                            : 'bg-pico-peach text-pico-navy'
                        }`}
                      >
                        {note.pinned ? 'Unpin' : 'Pin'}
                      </button>

                      {!isConfirming ? (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(note.id)}
                          className="pixel-btn min-h-8 px-2 py-1 bg-pico-red text-pico-cream font-heading text-[7px] uppercase"
                        >
                          Del
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDeleteNote(note.id)}
                            className="pixel-btn min-h-8 px-2 py-1 bg-pico-red text-pico-cream font-heading text-[7px] uppercase"
                          >
                            Yes
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="pixel-btn min-h-8 px-2 py-1 bg-pico-cream text-pico-navy font-heading text-[7px] uppercase"
                          >
                            No
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
