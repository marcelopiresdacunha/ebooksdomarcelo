import React, { useState } from 'react';
import { 
  BookOpen, Sparkles, ShoppingBag, Settings, CheckCircle, 
  ArrowRight, Download, Eye, ShieldCheck, Zap, CreditCard, 
  Layers, PlusCircle, Trash2, FolderOpen 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('generator');
  const [themeInput, setThemeInput] = useState('');
  const [targetAudience, setTargetAudience] = useState('Iniciantes e Intermediários');
  const [priceInput, setPriceInput] = useState('47.00');
  const [isGenerating, setIsGenerating] = useState(false);
  const [mpLink, setMpLink] = useState('https://link.mercadopago.com.br/ebooks1');

  const [ebooksList, setEbooksList] = useState([
    {
      id: 'demo-1',
      title: "Dominando a Produtividade com Inteligência Artificial",
      subtitle: "O guia prático para automatizar tarefas e multiplicar seus resultados em até 10x",
      author: "E-book Master Studio",
      price: "47.00",
      theme: "Produtividade com IA",
      audience: "Profissionais e Empreendedores",
      colorGradient: "from-indigo-600 to-purple-800",
      chapters: Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        title: `Capítulo ${i + 1}: ${[
          'A Nova Era da Automação Digital',
          'Configurando seu Ecossistema de Ferramentas',
          'Engenharia de Prompts na Prática',
          'Automação de Tarefas Repetitivas',
          'Criação de Conteúdo em Larga Escala',
          'Análise de Dados e Tomada de Decisão',
          'Organização de Projetos e Fluxos de Trabalho',
          'Escrevendo e Editando Textos Densos',
          'Estudos de Caso e Aplicação Real',
          'O Roteiro Definitivo de 30 Dias'
        ][i]}`,
        pages: `Páginas ${i * 6 + 1} a ${i * 6 + 6}`,
        content: `Conteúdo detalhado do Capítulo ${i + 1} focado em Produtividade com IA. Aqui você encontra metodologias práticas e checklists para aplicar imediatamente.`
      }))
    }
  ]);

  const [currentEbookId, setCurrentEbookId] = useState('demo-1');
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);

  const activeEbook = ebooksList.find(b => b.id === currentEbookId) || ebooksList[0];

  const handleGenerateUniversalEbook = () => {
    if (!themeInput.trim()) return;
    setIsGenerating(true);

    setTimeout(() => {
      const themeClean = themeInput.trim();
      const newId = `ebook-${Date.now()}`;
      
      const chapterTemplates = [
        `Introdução Prática e Fundamentos de ${themeClean}`,
        `Os Maiores Erros que Você Deve Evitar em ${themeClean}`,
        `Ferramentas e Recursos Essenciais para ${themeClean}`,
        `Passo a Passo Rápido: Do Zero ao Primeiro Resultado`,
        `Estratégias Avançadas Aplicadas a ${themeClean}`,
        `Otimização de Tempo e Máxima Eficiência`,
        `Estudos de Caso e Casos Reais de Sucesso`,
        `Resolução dos Problemas Mais Comuns`,
        `Como Escalar e Manter Resultados Constantes`,
        `Plano de Ação Executável de 30 Dias`
      ];

      const gradients = [
        'from-blue-600 to-cyan-800',
        'from-emerald-600 to-teal-900',
        'from-violet-600 to-indigo-900',
        'from-rose-600 to-red-900',
        'from-amber-600 to-orange-800'
      ];
      const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];

      const generatedChapters = chapterTemplates.map((titleText, idx) => ({
        id: idx + 1,
        title: `Capítulo ${idx + 1}: ${titleText}`,
        pages: `Páginas ${idx * 6 + 1} a ${idx * 6 + 6}`,
        content: `Conteúdo completo do Capítulo ${idx + 1} sobre ${themeClean}. Adaptado para o público-alvo ${targetAudience}, com foco em resultados práticos.`
      }));

      const newEbook = {
        id: newId,
        title: `O Guia Definitivo de ${themeClean}`,
        subtitle: `Tudo o que você precisa saber para dominar ${themeClean} de forma simples e prática.`,
        author: "E-book Master Studio",
        price: priceInput || "47.00",
        theme: themeClean,
        audience: targetAudience,
        colorGradient: randomGradient,
        chapters: generatedChapters
      };

      setEbooksList([newEbook, ...ebooksList]);
      setCurrentEbookId(newId);
      setSelectedChapterIndex(0);
      setIsGenerating(false);
      setThemeInput('');
      setActiveTab('sales');
    }, 1200);
  };

  const handleDeleteEbook = (id) => {
    if (ebooksList.length <= 1) return;
    const filtered = ebooksList.filter(b => b.id !== id);
    setEbooksList(filtered);
    if (currentEbookId === id) {
      setCurrentEbookId(filtered[0].id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-400"/>
            <span className="font-bold text-lg text-white">EBookCraft Universal</span>
          </div>
          <nav className="flex gap-2">
            <button onClick={() => setActiveTab('generator')} className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 ${activeTab === 'generator' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>
              <PlusCircle className="w-4 h-4"/> Criar
            </button>
            <button onClick={() => setActiveTab('library')} className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 ${activeTab === 'library' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>
              <FolderOpen className="w-4 h-4"/> Biblioteca
            </button>
            <button onClick={() => setActiveTab('sales')} className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 ${activeTab === 'sales' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>
              <Eye className="w-4 h-4"/> Vendas
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'generator' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-3xl font-extrabold text-white text-center">Gerador Universal de E-books</h1>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
              <input
                type="text"
                value={themeInput}
                onChange={(e) => setThemeInput(e.target.value)}
                placeholder="Digite o tema (ex: Investimentos, Culinária...)"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
              />
              <button
                onClick={handleGenerateUniversalEbook}
                disabled={isGenerating || !themeInput.trim()}
                className="w-full bg-indigo-600 py-3 rounded-xl font-semibold text-white"
              >
                {isGenerating ? 'Gerando...' : 'Criar E-book e Página'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'library' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ebooksList.map(book => (
              <div key={book.id} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                <h3 className="font-bold text-white text-base">{book.title}</h3>
                <button
                  onClick={() => { setCurrentEbookId(book.id); setActiveTab('sales'); }}
                  className="w-full bg-indigo-600/30 py-2 rounded-lg text-xs"
                >
                  Ver Página de Vendas
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'sales' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-4xl font-black text-white text-center">{activeEbook.title}</h1>
            <div className="bg-gradient-to-r from-indigo-900 to-slate-900 p-8 rounded-2xl flex justify-between items-center">
              <div>
                <div className="text-3xl font-bold text-white">R$ {activeEbook.price}</div>
              </div>
              <a href={mpLink} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 px-8 py-4 rounded-xl font-bold">
                Comprar Agora
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}