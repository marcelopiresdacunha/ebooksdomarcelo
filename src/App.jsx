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
      alert('Cole a sua chave de API do Gemini no campo "Chave de API do Gemini" abaixo para gerar o e-book.');
      return;
    }

    setIsGenerating(true);

    const prompt = `Você é um escritor profissional. Crie um e-book completo sobre o tema: "${themeInput}".
    Responda APENAS em JSON válido com esta estrutura exata:
    {
      "title": "${themeInput}",
      "price": "47,00",
      "chapters": [
        { "title": "Capítulo 1: Introdução", "content": "Texto detalhado e explicativo sobre o capítulo..." },
        { "title": "Capítulo 2: Passo a Passo", "content": "Orientações práticas para o tema..." },
        { "title": "Capítulo 3: Estratégias Avançadas", "content": "Técnicas eficientes e aprofundadas..." },
        { "title": "Capítulo 4: Conclusão", "content": "Encerramento e próximos passos..." }
      ]
    }`;

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${effectiveKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Chave de API inválida ou erro na API');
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
              className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Voltar à Biblioteca
            </button>

            <div className="border-b border-slate-800 pb-6">
              <h1 className="text-3xl font-extrabold text-white mb-2">{readingBook.title}</h1>
              <p className="text-sm text-slate-400">E-book gerado por Inteligência Artificial</p>
            </div>

            <div className="space-y-8">
              {readingBook.chapters.map((chap, idx) => (
                <div key={idx} className="space-y-3 bg-slate-950/60 p-6 rounded-2xl border border-slate-800/80">
                  <h3 className="text-xl font-bold text-indigo-300">{chap.title}</h3>
                  <p className="text-slate-300 leading-relaxed text-base whitespace-pre-line">{chap.content}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'create' && (
              <div className="max-w-xl mx-auto space-y-8">
                <div className="text-center space-y-3">
                  <h1 className="text-4xl font-extrabold tracking-tight text-white">Gerador de E-books com IA</h1>
                  <p className="text-slate-400">Digite qualquer tema e a IA escreverá o e-book inteiro em segundos.</p>
                </div>

                <form onSubmit={handleCreate} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Tema do E-book</label>
                    <input
                      type="text"
                      value={themeInput}
                      onChange={(e) => setThemeInput(e.target.value)}
                      placeholder="ex: maos macias e suaves..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isGenerating || !themeInput.trim()}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        A IA está a escrever o seu e-book...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" /> Gerar E-book com IA
                      </>
                    )}
                  </button>
                </form>

                <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-3">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    <Key className="w-4 h-4 text-amber-400" /> Chave de API do Gemini (Obrigatório)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="Cole aqui a sua chave AIzaSy..."
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={handleSaveKey}
                      className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition"
                    >
                      Guardar
                    </button>
                  </div>
                  <p className="text-xs text-slate-500">
                    Obtenha a sua chave gratuita em <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-indigo-400 underline">aistudio.google.com</a>
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'library' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Sua Biblioteca de E-books Gerados</h2>
                {ebooksList.length === 0 ? (
                  <p className="text-slate-500">Nenhum e-book gerado ainda. Vá à aba "Criar com IA".</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {ebooksList.map((book) => (
                      <div key={book.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                          <div className="w-12 h-12 bg-indigo-600/20 text-indigo-400 rounded-xl flex items-center justify-center">
                            <BookOpen className="w-6 h-6" />
                          </div>
                          <h3 className="text-xl font-bold text-white">{book.title}</h3>
                        </div>

                        <div className="space-y-2">
                          <button
                            onClick={() => setReadingBook(book)}
                            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                          >
                            <Eye className="w-4 h-4" /> Ler E-book Completo
                          </button>

                          <button
                            onClick={() => {
                              setActiveEbook(book);
                              setActiveTab('sales');
                            }}
                            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                          >
                            Ver Página de Vendas <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'sales' && activeEbook && (
              <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 p-10 text-center space-y-6 border-b border-slate-800">
                  <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest">
                    Oferta Exclusiva
                  </span>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
                    {activeEbook.title}
                  </h1>
                </div>

                <div className="p-8 md:p-10 space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-400" /> O que vai aprender:
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {activeEbook.chapters.map((chap, idx) => (
                        <div key={idx} className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-slate-200">{chap.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-950 border border-indigo-500/30 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Preço Promocional</span>
                      <div className="text-4xl font-extrabold text-white">
                        R$ {activeEbook.price}
                      </div>
                    </div>

                    <button
                      onClick={() => alert('Redirecionando para o gateway de pagamento...')}
                      className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl text-lg flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
                    >
                      Garantir Meu Acesso Agora <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}