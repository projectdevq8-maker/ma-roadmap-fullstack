import { useState, useEffect } from 'react'

function App() {
  const [taches, setTaches] = useState([]);
  const [saisie, setSaisie] = useState("");

  useEffect(() => {
    fetch('http://localhost:3000/api/taches')
      .then(res => res.json())
      .then(data => setTaches(data))
      .catch(err => console.error("Erreur serveur:", err));
  }, []);

  const ajouterTache = async () => {
    if (!saisie) return;
    const response = await fetch('http://localhost:3000/api/taches', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texte: saisie })
    });
    const nouvelle = await response.json();
    setTaches([...taches, nouvelle]);
    setSaisie("");
  };

  const toggleTache = async (id) => {
    const response = await fetch(`http://localhost:3000/api/taches/${id}`, {
      method: 'PUT'
    });
    const modifiee = await response.json();
    setTaches(taches.map(t => t.id === id ? modifiee : t));
  };

  const supprimerTache = async (e, id) => {
    e.stopPropagation();
    await fetch(`http://localhost:3000/api/taches/${id}`, { method: 'DELETE' });
    setTaches(taches.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 flex flex-col items-center">
      <div className="max-w-md w-full">
        <h1>Le Projet de [abou djessim]</h1>
        
        <div className="flex gap-2 mb-8">
          <input 
            type="text" 
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
            className="flex-1 bg-slate-800 border border-slate-700 p-3 rounded-lg outline-none focus:border-indigo-500"
            placeholder="Nouvel objectif..."
          />
          <button onClick={ajouterTache} className="bg-indigo-600 px-6 py-3 rounded-lg font-bold hover:bg-indigo-500">+</button>
        </div>

        <div className="space-y-3">
          {taches.map(t => (
            <div 
              key={t.id} 
              onClick={() => toggleTache(t.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center ${
                t.fait ? "bg-slate-800/50 border-emerald-500/50" : "bg-slate-800 border-slate-700"
              }`}
            >
              <span className={t.fait ? "line-through text-slate-500" : "text-slate-200"}>{t.texte}</span>
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${t.fait ? "bg-emerald-500 border-emerald-500" : "border-slate-600"}`}>
                  {t.fait && "✓"}
                </div>
                <button onClick={(e) => supprimerTache(e, t.id)} className="text-slate-500 hover:text-red-500">✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App