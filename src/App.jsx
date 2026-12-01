import React, { useState } from 'react';
import { BookOpen, Sparkles, Library, ShoppingCart, CheckCircle, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('create');
  const [themeInput, setThemeInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [ebooksList, setEbooksList] = useState([
    {
      id: 1,
      title: 'Guia Prático de Investimentos',
      price: '47,00',
      chapters: [
        'Introdução aos Investimentos Inteligentes',
        'Como Construir sua Reserva de Emergência',
        'Renda Fixa vs. Renda Variável Descomplicada',
        'Estratégias para o Longo Prazo'
      ]
    }
  ]);
  const [activeEbook, setActiveEbook] = useState(ebooksList[0]);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!themeInput.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      const newEbook = {
        id: Date.now(),
        title: themeInput,
        price: '47,00',
        chapters: [
          `Capítulo 1: Fundamentos de ${themeInput}`,
          `Capítulo 2: Primeiros Passos na Prática`,
          `Capítulo 3: Estratégias Avançadas`,
          `Capítulo 4: Conclusão e Próximos Passos`
        ]
      };

      setEbooksList([newEbook, ...ebooksList]);
      setActiveEbook(newEbook);
      setIsGenerating(false);
      setThemeInput('');
      setActiveTab('library');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-indigo-400">
            <Sparkles className="w-6 h-6 text-indigo-500" />
            <span>EBookCraft Universal</span>
          </div>

          <nav className="flex gap-2">
            <button
              onClick={() => setActiveTab('create')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'create' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4" /> Criar
            </button>
            <button
              onClick={() => setActiveTab('library')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'library' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Library className="w-4 h-4" /> Biblioteca ({ebooksList.length})
            </button>
            {activeEbook && (
              <button
                onClick={() => setActiveTab('sales')}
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

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Tab: Criar */}
        {activeTab === 'create' && (
          <div className="max-w-xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <h1 className="text-4xl font-extrabold tracking-tight text-white">Gerador Universal de E-books</h1>
              <p className="text-slate-400">Digite um tema e gere a estrutura completa do e-book e da página de vendas.</p>
            </div>

            <form onSubmit={handleCreate} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Tema do E-book</label>
                <input
                  type="text"
                  value={themeInput}
                  onChange={(e) => setThemeInput(e.target.value)}
                  placeholder="ex: Investimentos, Culinária, Produtividade..."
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
                    Gerando Conteúdo...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" /> Criar E-book e Página
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Tab: Biblioteca */}
        {activeTab === 'library' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Sua Biblioteca de E-books</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ebooksList.map((book) => (
                <div key={book.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-indigo-600/20 text-indigo-400 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{book.title}</h3>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Capítulos inclusos:</p>
                      <ul className="space-y-1 text-sm text-slate-300">
                        {book.chapters.map((chap, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            {chap}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveEbook(book);
                      setActiveTab('sales');
                    }}
                    className="w-full bg-slate-800 hover:bg-indigo-600 text-white py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition"
                  >
                    Ver Página de Vendas <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Página de Vendas Premium */}
        {activeTab === 'sales' && activeEbook && (
          <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            {/* Hero Header */}
            <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 p-10 text-center space-y-6 border-b border-slate-800">
              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest">
                Oferta Exclusiva
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
                {activeEbook.title}
              </h1>
              <p className="text-lg text-slate-300 max-w-xl mx-auto">
                Domine todos os conceitos essenciais com um método prático, direto ao ponto e desenvolvido para gerar resultados rápidos.
              </p>
            </div>

            {/* Conteúdo */}
            <div className="p-8 md:p-10 space-y-8">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-400" /> O que você vai aprender:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeEbook.chapters.map((chap, idx) => (
                    <div key={idx} className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-slate-200">{chap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Checkout Box */}
              <div className="bg-slate-950 border border-indigo-500/30 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Preço Promocional</span>
                  <div className="text-4xl font-extrabold text-white">
                    R$ {activeEbook.price} <span className="text-sm font-normal text-slate-400">à vista</span>
                  </div>
                </div>

                <button
                  onClick={() => alert('Integração com gateway de pagamento (Hotmart/Kiwify/Stripe)!')}
                  className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl text-lg flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
                >
                  Garantir Meu Acesso Agora <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}