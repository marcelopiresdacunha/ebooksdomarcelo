import React, { useState } from 'react';
import { BookOpen, Sparkles, Library, ShoppingCart, CheckCircle, ArrowRight, Eye, ArrowLeft, Key } from 'lucide-react';

export default function App() {
  const [apiKey, setApiKey] = useState(
    import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('gemini_key') || ''
  );
  const [activeTab, setActiveTab] = useState('create');
  const [themeInput, setThemeInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [readingBook, setReadingBook] = useState(null);
  const [ebooksList, setEbooksList] = useState([]);
  const [activeEbook, setActiveEbook] = useState(null);

  const handleSaveKey = (e) => {
    e.preventDefault();
    const cleanKey = apiKey.trim();
    if (!cleanKey) {
      alert('Por favor, digite uma chave de API válida.');
      return;
    }
    localStorage.setItem('gemini_key', cleanKey);
    alert('Chave de API guardada com sucesso no navegador!');
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!themeInput.trim()) return;

    const effectiveKey = (apiKey || localStorage.getItem('gemini_key') || '').trim();

    if (!effectiveKey) {
      alert('Cole a sua chave de API do Gemini no campo abaixo para gerar o e-book.');
      return;
    }

    setIsGenerating(true);

    const prompt = `Você é um escritor profissional de e-books. Crie um e-book completo e detalhado sobre o tema: "${themeInput}".
Responda EXCLUSIVAMENTE em formato JSON válido, sem texto adicional antes ou depois, seguindo esta estrutura exata:
{
  "title": "${themeInput}",
  "price": "47,00",
  "chapters": [
    { "title": "Capítulo 1: Introdução Completa", "content": "Escreva aqui um texto longo, rico e explicativo sobre o tema..." },
    { "title": "Capítulo 2: Guia Prático Passo a Passo", "content": "Escreva aqui orientações práticas e detalhadas..." },
    { "title": "Capítulo 3: Estratégias Avançadas", "content": "Escreva aqui segredos e métodos avançados..." },
    { "title": "Capítulo 4: Conclusão e Plano de Ação", "content": "Escreva aqui o encerramento e os próximos passos..." }
  ]
}`;

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${effectiveKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Erro na comunicação com a API Gemini.');
      }

      const rawText = data.candidates[0].content.parts[0].text;
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);

      if (jsonMatch) {
        const parsedBook = JSON.parse(jsonMatch[0]);
        const newBook = { id: Date.now(), ...parsedBook };

        setEbooksList([newBook, ...ebooksList]);
        setActiveEbook(newBook);
        setReadingBook(newBook);
        setThemeInput('');
        setActiveTab('library');
      } else {
        alert('Não foi possível formatar o e-book gerado pela IA. Tente novamente.');
      }
    } catch (err) {
      console.error(err);
      alert(`Erro na ligação: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-indigo-400">
            <Sparkles className="w-6 h-6 text-indigo-500" />
            <span>EBookCraft IA Real</span>
          </div>

          <nav className="flex gap-2">
            <button
              onClick={() => { setReadingBook(null); setActiveTab('create'); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'create' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4" /> Criar com IA
            </button>
            <button
              onClick={() => { setReadingBook(null); setActiveTab('library'); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'library' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Library className="w-4 h-4" /> Biblioteca ({ebooksList.length})
            </button>
            {activeEbook && (
              <button
                onClick={() => { setReadingBook(null); setActiveTab('sales'); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                  activeTab === 'sales' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <ShoppingCart className="w-4 h-4" /> Página de Vendas
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {readingBook ? (
          <div className="max-w-3xl mx-auto space-y-8 bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl">
            <button
              onClick={() => setReadingBook(null)}
              className="flex items-center gap-2 text-indigo-