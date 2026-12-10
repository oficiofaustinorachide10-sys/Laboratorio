import React, { useState } from 'react';
import { Cloud, LogIn, Plus, Trash2 } from 'lucide-react';
import { useFirebase } from '../context/FirebaseContext';

interface CloudObservationsPanelProps {
  moduleId: string;
  elementId: string;
  elementName: string;
}

export const CloudObservationsPanel: React.FC<CloudObservationsPanelProps> = ({
  moduleId,
  elementId,
  elementName,
}) => {
  const { user, signInWithGoogle, observations, saveObservation, deleteObservation } =
    useFirebase();
  const [noteText, setNoteText] = useState('');
  const [saving, setSaving] = useState(false);

  const normalizedEl = elementId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80);
  const matchingNotes = observations.filter(
    (o) => o.moduleId === moduleId && o.elementId === normalizedEl
  );

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim() || !user) return;
    setSaving(true);
    try {
      await saveObservation({
        moduleId,
        elementId,
        note: noteText.trim(),
      });
      setNoteText('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
          <Cloud className="w-3.5 h-3.5 text-cyan-700" />
          Registo Científico na Nuvem (Firebase)
        </div>
        {user && (
          <span className="text-[11px] font-mono text-cyan-800 truncate max-w-[140px]">
            {user.displayName || 'Ligado'}
          </span>
        )}
      </div>

      {!user ? (
        <div className="space-y-2">
          <p className="text-xs text-slate-600 leading-relaxed">
            Guarde observações sobre <strong>{elementName}</strong> directamente na sua conta
            Firebase (zero armazenamento local no dispositivo).
          </p>
          <button
            type="button"
            onClick={signInWithGoogle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0A1628] hover:bg-slate-800 text-white text-xs font-medium"
          >
            <LogIn className="w-3.5 h-3.5 text-cyan-400" />
            Entrar com Google (Firebase)
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <form onSubmit={handleSave} className="flex gap-2">
            <input
              type="text"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              maxLength={400}
              placeholder={`Nota anatómica sobre ${elementName}...`}
              className="flex-1 px-2.5 py-1.5 text-xs rounded-md border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-cyan-600"
            />
            <button
              type="submit"
              disabled={saving || !noteText.trim()}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Guardar
            </button>
          </form>

          {matchingNotes.length === 0 ? (
            <p className="text-[11px] text-slate-500">
              Ainda não registou observações na nuvem para esta estrutura.
            </p>
          ) : (
            <ul className="space-y-1.5 max-h-32 overflow-y-auto">
              {matchingNotes.map((obs) => (
                <li
                  key={obs.id}
                  className="flex items-start justify-between gap-2 bg-white border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-800"
                >
                  <span className="leading-snug">{obs.note}</span>
                  <button
                    type="button"
                    onClick={() => deleteObservation(obs.id)}
                    className="text-slate-400 hover:text-rose-600 shrink-0"
                    aria-label="Apagar observação"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
