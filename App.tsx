import React, { useState, useEffect } from 'react';
import { analyzeTranscript } from './services/geminiService';
import { ProjectAnalysisResult, AnalysisStatus } from './types';
import { BudgetView } from './components/BudgetView';
import { MilestonesView } from './components/MilestonesView';
import { UserStoriesView } from './components/UserStoriesView';
import { 
  Sparkles, 
  FileText, 
  DollarSign, 
  Flag, 
  Users, 
  ChevronRight, 
  Loader2,
  BrainCircuit,
  LayoutTemplate,
  ArrowRight
} from 'lucide-react';

function App() {
  const [transcript, setTranscript] = useState('');
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<ProjectAnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState<'budget' | 'milestones' | 'stories'>('budget');
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!transcript.trim()) return;
    
    setStatus(AnalysisStatus.ANALYZING);
    setError(null);

    try {
      const data = await analyzeTranscript(transcript);
      setResult(data);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (e: any) {
      setStatus(AnalysisStatus.ERROR);
      setError(e.message || "Hubo un error al analizar la transcripción.");
    }
  };

  const loadSample = () => {
    const sample = `Reunión inicial: Cliente "TechFresh" - Plataforma de E-commerce B2B.
    Asistentes: Juan (Cliente), Maria (PM), Pedro (Dev).
    
    Juan: Necesitamos un sistema para vender frutas al por mayor a restaurantes. Lo más importante es que sea rápido.
    Maria: ¿Qué presupuesto tienen?
    Juan: Alrededor de 50.000 USD. Queremos lanzarlo en 3 meses.
    Pedro: Necesitaremos un panel de administración, catálogo de productos con precios dinámicos por volumen, y un sistema de facturación automático.
    Juan: Sí, y también una app móvil para los repartidores, para que escaneen la entrega.
    Pedro: La app móvil tomará más tiempo, quizás un mes extra. ¿React Native?
    Maria: Ok, definamos fases. Fase 1: Web y Panel Admin. Fase 2: App Móvil.
    Juan: Perfecto. Como usuario administrador quiero poder subir CSVs con precios masivos.
    Pedro: Entendido. También necesitamos integración con Stripe y pasarela de pagos local.
    Maria: Ok, entonces para el presupuesto consideraremos: Backend (Node), Frontend Web (React), App Móvil, Diseño UX/UI, y Gestión. 
    Juan: ¿Podemos tener el MVP web en 8 semanas?
    Maria: Es ajustado pero posible si priorizamos el catálogo y checkout simple.`;
    setTranscript(sample);
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 font-sans text-zinc-100 relative overflow-hidden">
      
      {/* Ambient Lighting Background */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-zinc-950/70 border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 p-2 rounded-xl border border-primary/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
              <BrainCircuit className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                ProjectArchitect <span className="text-zinc-600 font-light">|</span> AI
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-xs font-medium text-zinc-500 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 hidden sm:block">
              v2.0 Beta
            </div>
            <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors font-medium">Docs</a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full items-start">
          
          {/* Left Panel: Input */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="bg-zinc-900/60 backdrop-blur-md rounded-2xl shadow-2xl border border-zinc-800/60 p-1 flex flex-col h-[calc(100vh-8rem)] sticky top-24 transition-all duration-300 hover:border-zinc-700/60">
              <div className="p-5 border-b border-zinc-800/50 flex items-center justify-between bg-zinc-900/40 rounded-t-xl">
                <h2 className="font-semibold text-zinc-200 flex items-center gap-2 text-sm uppercase tracking-wide">
                  <FileText className="w-4 h-4 text-primary" />
                  Input Data
                </h2>
                <button 
                  onClick={loadSample}
                  className="text-xs text-zinc-400 hover:text-primary font-medium transition-colors px-3 py-1.5 rounded-lg hover:bg-primary/10 border border-transparent hover:border-primary/20"
                >
                  Cargar Ejemplo
                </button>
              </div>
              
              <textarea
                className="flex-1 w-full p-5 bg-transparent focus:outline-none resize-none text-sm text-zinc-300 placeholder-zinc-600 leading-7 font-mono scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent"
                placeholder="// Pega aquí la transcripción de la reunión..."
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                disabled={status === AnalysisStatus.ANALYZING}
              />

              <div className="p-4 bg-zinc-900/40 border-t border-zinc-800/50 rounded-b-xl">
                <button
                  onClick={handleAnalyze}
                  disabled={!transcript.trim() || status === AnalysisStatus.ANALYZING}
                  className={`w-full group relative overflow-hidden flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 ${
                    !transcript.trim() || status === AnalysisStatus.ANALYZING
                      ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700'
                      : 'bg-primary hover:bg-blue-500 border border-primary/50 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]'
                  }`}
                >
                  {status === AnalysisStatus.ANALYZING ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Procesando...</span>
                    </>
                  ) : (
                    <>
                      <span className="relative z-10 flex items-center gap-2">
                        Generar Estructura <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </>
                  )}
                </button>
                {error && (
                  <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs text-center animate-fade-in">
                    {error}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel: Output */}
          <div className="lg:col-span-8">
            {status === AnalysisStatus.SUCCESS && result ? (
              <div className="space-y-6 animate-slide-up">
                
                {/* Project Header */}
                <div className="bg-zinc-900/60 backdrop-blur-md rounded-2xl shadow-xl border border-zinc-800/60 p-8 relative overflow-hidden group">
                   <div className="absolute top-0 left-0 w-1 h-full bg-primary/80"></div>
                   <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:bg-primary/10 transition-all duration-700"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                      <LayoutTemplate className="w-4 h-4" />
                      Proyecto Generado
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">{result.projectName}</h2>
                    <p className="text-zinc-400 leading-relaxed text-lg font-light">{result.summary}</p>
                  </div>
                </div>

                {/* Tabs Navigation */}
                <div className="flex p-1.5 bg-zinc-900/80 backdrop-blur rounded-xl border border-zinc-800 sticky top-20 z-40 shadow-xl">
                  <button
                    onClick={() => setActiveTab('budget')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                      activeTab === 'budget' 
                        ? 'bg-zinc-800 text-white shadow-lg border border-zinc-700/50' 
                        : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/30'
                    }`}
                  >
                    <DollarSign className="w-4 h-4" />
                    Presupuesto
                  </button>
                  <button
                    onClick={() => setActiveTab('milestones')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                      activeTab === 'milestones' 
                        ? 'bg-zinc-800 text-white shadow-lg border border-zinc-700/50' 
                        : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/30'
                    }`}
                  >
                    <Flag className="w-4 h-4" />
                    Hitos
                  </button>
                  <button
                    onClick={() => setActiveTab('stories')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                      activeTab === 'stories' 
                        ? 'bg-zinc-800 text-white shadow-lg border border-zinc-700/50' 
                        : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/30'
                    }`}
                  >
                    <Users className="w-4 h-4" />
                    Historias
                  </button>
                </div>

                {/* Tab Content */}
                <div className="min-h-[500px]">
                  {activeTab === 'budget' && <BudgetView budget={result.budget} />}
                  {activeTab === 'milestones' && <MilestonesView milestones={result.milestones} />}
                  {activeTab === 'stories' && <UserStoriesView stories={result.userStories} />}
                </div>

              </div>
            ) : status === AnalysisStatus.ANALYZING ? (
              <div className="h-[600px] flex flex-col items-center justify-center space-y-8 rounded-2xl border border-zinc-800/50 bg-zinc-900/20 backdrop-blur-sm">
                <div className="relative">
                  <div className="w-24 h-24 border-4 border-zinc-800 rounded-full"></div>
                  <div className="absolute top-0 left-0 w-24 h-24 border-4 border-t-primary border-r-primary/50 border-b-transparent border-l-transparent rounded-full animate-spin shadow-[0_0_20px_rgba(59,130,246,0.2)]"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-primary/80 animate-pulse" />
                  </div>
                </div>
                <div className="text-center max-w-md space-y-3 animate-pulse">
                  <h3 className="text-2xl font-semibold text-white">Analizando Conversación</h3>
                  <p className="text-zinc-500">
                    Nuestra IA está estructurando los requerimientos, calculando costos y definiendo los hitos del proyecto...
                  </p>
                </div>
              </div>
            ) : (
              /* Empty State */
              <div className="h-[calc(100vh-8rem)] flex flex-col items-center justify-center space-y-8 text-zinc-600 border border-dashed border-zinc-800/50 rounded-3xl bg-zinc-900/20 backdrop-blur-sm">
                <div className="relative group">
                   <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all duration-500"></div>
                   <div className="relative w-24 h-24 bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <ChevronRight className="w-10 h-10 text-zinc-700 ml-1 group-hover:text-primary transition-colors" />
                   </div>
                </div>
                <div className="text-center max-w-sm px-6">
                  <h3 className="text-xl font-semibold text-zinc-300 mb-2">Esperando Datos</h3>
                  <p className="text-zinc-500 leading-relaxed">
                    Pega la transcripción de tu reunión en el panel izquierdo para comenzar la transformación mágica.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;