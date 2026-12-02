import React, { useState } from 'react';
import { BookOpen, Sparkles, Library, ShoppingCart, CheckCircle, ArrowRight, Eye, ArrowLeft, Key, Download, Loader2 } from 'lucide-react';

export default function App() {
  const [apiKey, setApiKey] = useState(
    import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('gemini_key') || ''
  );
  const [activeTab, setActiveTab] = useState('create');
  const [themeInput, setThemeInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState('');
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
    alert('Chave de API guardada com sucesso!');
  };

  const fetchGeminiWithFallback = async (promptText, key) => {
    const models = ['gemini-3.8-flash', 'gemini-2.5-flash'];
    
    for (const model of models) {
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] })
          });

          const data = await res.json();

          if (res.ok) {
            const candidate = data.candidates && data.candidates[0];
            const textPart = candidate && candidate.content && candidate.content.parts && candidate.content.parts[0];
            if (textPart && textPart.text) return textPart.text;
          }

          if (data.error?.message?.includes('high demand') || res.status === 503 || res.status === 429) {
            setGenerationProgress(`Servidor em alta procura. Redirecionando requisição...`);
            await new Promise((r) => setTimeout(r, 2000));
            continue;
          }
        } catch (err) {
          await new Promise((r) => setTimeout(r, 1500));
        }
      }
    }
    throw new Error('Servidores temporariamente ocupados. Aguarde alguns segundos e tente novamente.');
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!themeInput.trim()) return;

    const effectiveKey = (apiKey || localStorage.getItem('gemini_key') || '').trim();

    if (!effectiveKey) {
      alert('Cole a sua chave da API do Gemini no campo indicado abaixo.');
      return;
    }

    setIsGenerating(true);
    setGenerationProgress('A projetar a estrutura e os capítulos do e-book...');

    try {
      const outlinePrompt = `Você é um autor especialista e criador de e-books de alta conversão. 
      Crie a estrutura detalhada para um e-book profissional e completo sobre o tema: "${themeInput}".
      Responda EXCLUSIVAMENTE em formato JSON válido, seguindo esta estrutura exata:
      {
        "title": "Título Impactante do E-book",
        "subtitle": "Subtítulo Persuasivo",
        "price": "97,00",
        "chaptersOutline": [
          { "chapterNum": 1, "title": "Nome do Capítulo 1", "imagePrompt": "Prompt em inglês conciso para imagem 3d digital art render" },
          { "chapterNum": 2, "title": "Nome do Capítulo 2", "imagePrompt": "Prompt em inglês conciso para imagem 3d digital art render" },
          { "chapterNum": 3, "title": "Nome do Capítulo 3", "imagePrompt": "Prompt em inglês conciso para imagem 3d digital art render" },
          { "chapterNum": 4, "title": "Nome do Capítulo 4", "imagePrompt": "Prompt em inglês conciso para imagem 3d digital art render" },
          { "chapterNum": 5, "title": "Nome do Capítulo 5", "imagePrompt": "Prompt em inglês conciso para imagem 3d digital art render" }
        ]
      }`;

      const rawOutline = await fetchGeminiWithFallback(outlinePrompt, effectiveKey);
      const jsonOutlineMatch = rawOutline.match(/\{[\s\S]*\}/);
      if (!jsonOutlineMatch) throw new Error('Não foi possível formatar o sumário inicial da IA.');

      const outline = JSON.parse(jsonOutlineMatch[0]);
      const fullChapters = [];
      const chaptersList = outline.chaptersOutline || [];

      for (let i = 0; i < chaptersList.length; i++) {
        const chap = chaptersList[i];
        setGenerationProgress(`A escrever e ilustrar o Capítulo ${i + 1} de ${chaptersList.length}: ${chap.title}...`);

        const contentPrompt = `Escreva o conteúdo completo, extenso e educativo para o Capítulo ${chap.chapterNum}: "${chap.title}" do e-book sobre "${themeInput}".
        Desenvolva tópicos detalhados com explicações, passos de ação e guia prático.`;

        let chapContent = '';
        try {
          chapContent = await fetchGeminiWithFallback(contentPrompt, effectiveKey);
        } catch (err) {
          chapContent = `Conteúdo do capítulo em desenvolvimento.`;
        }

        const cleanPrompt = encodeURIComponent((chap.imagePrompt || themeInput) + ' clean 3d render');
        const imageUrl = `https://image.pollinations.ai/prompt/${cleanPrompt}?width=800&height=450&nologo=true&seed=${Date.now() + i}`;

        fullChapters.push({
          title: chap.title,
          content: chapContent || 'Conteúdo gerado com sucesso.',
          imageUrl: imageUrl
        });
      }

      const newBook = {
        id: Date.now(),
        title: outline.title || themeInput,
        subtitle: outline.subtitle || '',
        price: outline.price || '97,00',
        chapters: fullChapters
      };

      setEbooksList([newBook, ...ebooksList]);
      setActiveEbook(newBook);
      setReadingBook(newBook);
      setThemeInput('');
      setActiveTab('library');
    } catch (err) {
      console.error(err);
      alert(`Aviso: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setGenerationProgress('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-indigo-400">
            <Sparkles className="w-6 h-6 text-indigo-500" />
            <span>EBookCraft Pro IA</span>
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
          <div className="max-w-4xl mx-auto space-y-8 bg-slate-900 border border-slate-800 p-8 md:p-12 rounded-3xl shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-6">
              <button
                onClick={() => setReadingBook(null)}
                className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Voltar à Biblioteca
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-sm font-medium transition cursor-pointer"
              >
                <Download className="w-4 h-4" /> Imprimir / Salvar PDF
              </button>
            </div>

            <div className="text-center space-y-3 py-6 border-b border-slate-800">
              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest">
                Edição Profissional Ilustrada
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">{readingBook.title}</h1>
              {readingBook.subtitle && <p className="text-lg text-slate-400 max-w-2xl mx-auto">{readingBook.subtitle}</p>}
            </div>

            <div className="space-y-12 py-4">
              {readingBook.chapters.map((chap, idx) => (
                <article key={idx} className="space-y-6 bg-slate-950/70 p-8 rounded-3xl border border-slate-800/80 shadow-inner">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Capítulo {idx + 1}</span>
                    <h2 className="text-2xl font-bold text-white">{chap.title}</h2>
                  </div>

                  {chap.imageUrl && (
                    <div className="overflow-hidden rounded-2xl border border-slate-800 shadow-lg my-4">
                      <img
                        src={chap.imageUrl}
                        alt={chap.title}
                        className="w-full h-64 md:h-80 object-cover hover:scale-105 transition duration-500"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="text-slate-300 leading-relaxed text-base md:text-lg whitespace-pre-line space-y-4">
                    {chap.content}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div>
            {activeTab === 'create' && (
              <div className="max-w-xl mx-auto space-y-8">
                <div className="text-center space-y-3">
                  <h1 className="text-4xl font-extrabold tracking-tight text-white">Gerador de E-books Pro</h1>
                  <p className="text-slate-400">Gere e-books extensos com vários capítulos e imagens ilustradas por IA.</p>
                </div>

                <form onSubmit={handleCreate} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Tema do E-book Pro</label>
                    <input
                      type="text"
                      value={themeInput}
                      onChange={(e) => setThemeInput(e.target.value)}
                      placeholder="ex: guia definitivo de meditação..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isGenerating || !themeInput.trim()}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    {isGenerating ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin text-white" />
                        <span>A processar...</span>
                      </div>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5" /> Gerar E-book Extenso + Imagens
                      </span>
                    )}
                  </button>

                  {isGenerating && (
                    <div className="bg-slate-950 border border-indigo-500/30 p-4 rounded-xl space-y-2 text-center">
                      <p className="text-sm font-medium text-indigo-300">{generationProgress}</p>
                      <p className="text-xs text-slate-500">A IA está a redigir os capítulos e a gerar imagens personalizadas...</p>
                    </div>
                  )}
                </form>

                <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-3">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    <Key className="w-4 h-4 text-amber-400" /> Chave da API do Gemini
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
                </div>
              </div>
            )}

            {activeTab === 'library' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Biblioteca Pro</h2>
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
                          <p className="text-xs text-slate-400">{book.chapters.length} capítulos ilustrados com IA</p>
                        </div>

                        <div className="space-y-2">
                          <button
                            onClick={() => setReadingBook(book)}
                            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                          >
                            <Eye className="w-4 h-4" /> Ler / Exportar E-book
                          </button>

                          <button
                            onClick={() => {
                              setActiveEbook(book);
                              setActiveTab('sales');
                            }}
                            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                          >
                            Página de Vendas <ArrowRight className="w-4 h-4" />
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
                    Edição Completa & Ilustrada
                  </span>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
                    {activeEbook.title}
                  </h1>
                  {activeEbook.subtitle && <p className="text-slate-300">{activeEbook.subtitle}</p>}
                </div>

                <div className="p-8 md:p-10 space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-400" /> Estrutura dos capítulos inclusos:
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
                      onClick={() => alert('Integração com gateway de pagamento!')}
                      className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl text-lg flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
                    >
                      Garantir Meu Acesso Agora <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}