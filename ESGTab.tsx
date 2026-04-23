import React from 'react';
import { motion } from 'motion/react';
import { BarChart3, ShieldCheck, TrendingUp, Award, Info } from 'lucide-react';

const CountUp = ({ value, suffix = "" }: { value: string, suffix?: string }) => {
  const num = parseInt(value);
  if (isNaN(num)) return <span>{value}</span>;
  
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {num}{suffix}
      </motion.span>
    </motion.span>
  );
};

export const ESGTab: React.FC = () => {
  return (
    <div className="p-8 h-full overflow-y-auto space-y-8 scroll-smooth">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4"
      >
        <div className="p-3 bg-blue-100 rounded-2xl shadow-sm">
          <BarChart3 className="text-blue-600 w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-[#00417B]">Relatórios ESG</h2>
          <p className="text-slate-500 font-medium">Governança, Social e Impacto Ambiental</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Índice de Diversidade", value: "84", suffix: "%", trend: "+5%", icon: TrendingUp, color: "text-green-500" },
          { label: "Governança Ética", value: "98", suffix: "%", trend: "100%", icon: ShieldCheck, color: "text-blue-500" },
          { label: "Retenção de Talentos", value: "92", suffix: "%", trend: "+2%", icon: Award, color: "text-orange-500" },
          { label: "Impacto Social", value: "Alto", suffix: "", trend: "ODS 8", icon: BarChart3, color: "text-purple-500" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
            className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow"
          >
            <stat.icon className={`w-6 h-6 ${stat.color} mb-2`} />
            <div className="text-[10px] uppercase font-black text-slate-400 tracking-tighter">{stat.label}</div>
            <div className="text-2xl font-black text-[#00417B] my-1">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="text-[10px] font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">{stat.trend}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-3xl p-8 overflow-hidden relative"
        >
          <div className="z-10 relative">
            <h3 className="text-xl font-bold text-[#00417B] mb-4">Relatório de Transparência</h3>
            <p className="text-slate-600 leading-relaxed">
              Nossa plataforma gera automaticamente relatórios de conformidade com as diretrizes ESG, 
              mapeando como cada ação de desenvolvimento profissional contribui para o capital humano sustentável.
            </p>
            <button className="mt-6 px-6 py-2 bg-[#00417B] text-white rounded-full font-bold text-sm hover:bg-[#F37021] transition-colors shadow-lg active:scale-95">
              Exportar Dashboard
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#F37021]/5 rounded-full blur-[60px] -mr-32 -mt-32" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white/40 border border-[#F37021]/20 rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <div className="p-2 bg-[#F37021]/10 rounded-lg shrink-0">
              <Info className="w-6 h-6 text-[#F37021]" />
            </div>
            <div>
              <h4 className="text-[#00417B] font-black uppercase text-xs tracking-widest mb-2">Curiosidade Recente</h4>
              <p className="text-slate-700 text-sm italic leading-relaxed">
                "Em 2024, as novas normas globais de contabilidade de sustentabilidade (IFRS S1 e S2) entraram em vigor, 
                tornando a transparência ESG não apenas uma escolha, mas um requisito regulatório em diversos mercados mundiais, 
                incluindo o Brasil."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
