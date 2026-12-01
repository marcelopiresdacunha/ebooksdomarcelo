import React, { useState } from 'react';
import { BookOpen, Sparkles, Library, ShoppingCart, CheckCircle, ArrowRight, Eye, ArrowLeft } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('library');
  const [themeInput, setThemeInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [readingBook, setReadingBook] = useState(null);
  
  const [ebooksList, setEbooksList] = useState([
    {
      id: 1,
      title: 'cuidado com os pés',
      price: '47,00',
      chapters: [
        { title: 'Capítulo 1: Fundamentos de cuidado com os pés', content: 'Cuidar da saúde dos pés é essencial para o bem-estar diário. Mantenha os pés limpos, secos e bem hidratados. Escolha calçados confortáveis e que permitam a respiração da pele.' },
        { title: 'Capítulo 2: Primeiros Passos na Prática', content: 'Adote uma rotina simples: lavagem diária com sabão neutro, secagem cuidadosa entre os dedos e corte reto das unhas para evitar encravamentos.' },
        { title: 'Capítulo 3: Estratégias Avançadas', content: 'Realize escalda-pés relaxantes com sais para aliviar a tensão ao fim do dia. Faça massagens circulares na planta dos pés para ativar a circulação sanguínea.' },
        { title: 'Capítulo 4: Conclusão e Próximos Passos', content: 'A prevenção é o melhor remédio. Caso note alterações persistentes, dores frequentes ou lesões, consulte um especialista de podologia.' }
      ]
    },
    {
      id: 2,
      title: 'Guia Prático de Investimentos',
      price: '47,00',
      chapters: [
        { title: 'Introdução aos Investimentos Inteligentes', content: 'Investir é o caminho para fazer o seu dinheiro trabalhar para si. Antes de começar, defina claramente os seus objetivos financeiros a curto, médio e longo prazo.' },
        { title: 'Como Construir sua Reserva de Emergência', content: 'A reserva de emergência deve cobrir entre 3 a 6 meses do seu custo de vida e estar guardada em aplicações de altíssima liquidez e baixo risco.' },
        { title: 'Renda Fixa vs. Renda Variável Descomplicada', content: 'Compreenda as diferenças fundamentais entre a segurança da Renda Fixa (Tesouro, CDBs) e o potencial de retorno da Renda Variável (Ações, FIIs).' },
        { title: 'Estratégias para o Longo Prazo', content: 'Reinvista sempre os rendimentos e dividendos para usufruir dos juros compostos. A paciência e a disciplina são os maiores aliados do investidor.' }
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
          { title: `Capítulo 1: Fundamentos de ${themeInput}`, content: `Este capítulo aborda os conceitos iniciais sobre ${themeInput}, preparando a base necessária para a sua jornada.` },
          { title: `Capítulo 2: Primeiros Passos na Prática`, content: `Aprenda como aplicar no dia a dia os princípios fundamentais de forma simples e descomplicada.` },
          { title: `Capítulo 3: Estratégias Avançadas`, content: `Aprofunde os conhecimentos com técnicas eficientes para alcançar os melhores resultados.` },
          { title: `Capítulo 4: Conclusão e Próximos Passos`, content: `Resumo do aprendizado e orientações práticas para manter a evolução constante.` }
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
              onClick={() => { setReadingBook(null); setActiveTab('create'); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'create' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4" /> Criar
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

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Leitor de E-book */}
        {readingBook ? (
          <div className="max-w-3xl mx-auto space-y-8 bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl">
            <button
              onClick={() => setReadingBook(null)}
              className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition"
            >
              <ArrowLeft className="w-4 h-4" /> Voltar à Biblioteca
            </button>

            <div className="border-b border-slate-800 pb-6">
              <h1 className="text-3xl font-extrabold text-white mb-2">{readingBook.title}</h1>
              <p className="text-sm text-slate-400">Leitura do e-book completo</p>
            </div>

            <div className="space-y-8">
              {readingBook.chapters.map((chap, idx) => (
                <div key={idx} className="space-y-3 bg-slate-950/60 p-6 rounded-2xl border border-slate-800/80">
                  <h3 className="text-xl font-bold text-indigo-300">{chap.title}</h3>
                  <p className="text-slate-300 leading-relaxed text-base">{chap.content}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Tab: Criar */}
            {activeTab === 'create' && (
              <div className="max-w-xl mx-auto space-y-8">
                <div className="text-center space-y-3">
                  <h1 className="text-4xl font-extrabold tracking-tight text-white">Gerador Universal de E-books</h1>
                  <p className="text-slate-400">Digite um tema e gere a estrutura e o conteúdo completo do e-book.</p>
                </div>

                <form onSubmit={handleCreate} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Tema do E-book</label>
                    <input
                      type="text"
                      value={themeInput}
                      onChange={(e) => setThemeInput(e.target.value)}
                      placeholder="ex: Investimentos, Culinária, Cuidado com os pés..."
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
                        Gerando E-book Completo...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" /> Criar E-book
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
                                {chap.title}
                              </li>
                            ))}
                          </ul>
                        </div>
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
              </div>
            )}

            {/* Tab: Página de Vendas */}
            {activeTab === 'sales' && activeEbook && (
              <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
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
                        R$ {activeEbook.price} <span className="text-sm font-normal text-slate-400">à vista</span>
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