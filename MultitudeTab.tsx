import React from 'react';
import { motion } from 'motion/react';
import { Users, Heart, Zap, Sparkles, Info } from 'lucide-react';

export const MultitudeTab: React.FC = () => {
  return (
    <div className="p-8 h-full overflow-y-auto space-y-8 scroll-smooth">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-4"
      >
        <div className="p-3 bg-orange-100 rounded-2xl shadow-sm">
          <Users className="text-[#F37021] w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-[#00417B]">Gestão Multitude</h2>
          <p className="text-slate-500 font-medium">Valorização da pluralidade e talentos diversos</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
          className="glass-card p-8 rounded-3xl border-l-8 border-l-[#F37021] shadow-sm hover:shadow-md transition-all"
        >
          <Sparkles className="text-[#F37021] w-12 h-12 mb-4" />
          <h3 className="text-xl font-black text-slate-800 mb-2">Cultura da Inclusão</h3>
          <p className="text-slate-600 leading-relaxed font-medium">
            Utilizamos IA para remover algoritmos de viés inconsciente em processos de seleção e promoção, 
            garantindo que o talento brilhe independente da origem ou perfil.
          </p>
        </motion.div>

        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
          className="glass-card p-8 rounded-3xl border-l-8 border-l-blue-500 shadow-sm hover:shadow-md transition-all"
        >
          <Heart className="text-blue-500 w-12 h-12 mb-4" />
          <h3 className="text-xl font-black text-slate-800 mb-2">Bem-estar Adaptativo</h3>
          <p className="text-slate-600 leading-relaxed font-medium">
            Programas de saúde mental e clima organizacional que se adaptam às necessidades específicas 
            de cada grupo de afinidade dentro da empresa.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 flex flex-col items-center justify-center p-12 glass-card rounded-3xl border border-dashed border-[#F37021]/30"
        >
          <Zap className="w-16 h-16 text-[#F37021] mb-4 animate-pulse" />
          <h4 className="text-lg font-bold text-[#00417B] text-center uppercase tracking-tight">Fator Humano + Potência IA</h4>
          <p className="text-slate-500 text-center max-w-lg mt-2 font-medium">
            O projeto Código Humano Senac foca em desbloquear o potencial latente de cada colaborador através de 
            insights em tempo real sobre barreiras de desenvolvimento.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, rotate: -2 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-orange-50 border border-orange-200 rounded-3xl p-6 flex flex-col justify-between shadow-sm"
        >
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-[#F37021]" />
            <span className="text-[#00417B] font-black text-xs uppercase tracking-widest">Você sabia?</span>
          </div>
          <p className="text-slate-700 text-sm italic leading-relaxed">
            "A neurodiversidade tornou-se um dos pilares centrais do RH em 2024. Empresas líderes estão adaptando 
            seus processos para incluir talentos neurodivergentes, reconhecendo visões únicas que impulsionam a inovação."
          </p>
        </motion.div>
      </div>
    </div>
  );
};
