import { Trash2 } from "lucide-react";
import { useStore } from "../store/useStore.js";

export default function NotesWidget() {
  const notes = useStore((state) => state.notes);
  const setNotes = useStore((state) => state.setNotes);

  return (
    <section className="widget notes-widget">
      <div className="widget-title">
        <div>
          <p className="eyebrow">Notes</p>
          <h2>Quick Memo</h2>
        </div>
        <button className="icon-button" type="button" onClick={() => setNotes("")} aria-label="Clear notes"><Trash2 size={18} /></button>
      </div>
      <textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Write a thought, task, or reminder..." />
    </section>
  );
}
