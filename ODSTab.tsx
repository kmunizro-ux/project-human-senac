import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Target, Globe, Sprout, Info } from 'lucide-react';

export const ODSTab: React.FC = () => {
  return (
    <div className="p-8 h-full overflow-y-auto space-y-8 scroll-smooth">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <div className="p-3 bg-green-100 rounded-2xl shadow-sm">
          <Leaf className="text-green-600 w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-[#00417B]">Sustentabilidade ODS</h2>
          <p className="text-slate-500 font-medium">Alinhamento estratégico com os objetivos da ONU</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "ODS 4: Educação", desc: "Desenvolvimento contínuo e acesso à educação corporativa de qualidade.", icon: Globe },
          { title: "ODS 5: Igualdade", desc: "Políticas de equidade de gênero e liderança feminina baseadas em dados.", icon: Target },
          { title: "ODS 8: Trabalho Decente", desc: "Crescimento sustentável e bem-estar no ambiente corporativo.", icon: Sprout },
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, type: "spring", damping: 12 }}
            className="glass-card p-6 rounded-3xl border-b-4 border-b-green-500 hover:translate-y-[-5px] transition-all cursor-default shadow-sm hover:shadow-md"
          >
            <item.icon className="w-10 h-10 text-green-500 mb-4" />
            <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 bg-[#00417B]/5 rounded-3xl p-8 border border-[#00417B]/10"
        >
          <h3 className="text-lg font-bold text-[#00417B] mb-4">Como a IA ajuda aqui?</h3>
          <p className="text-slate-600 leading-relaxed font-medium">
            Nossa IA analisa padrões de aprendizado e identifica lacunas que impedem o alcance das metas de sustentabilidade, 
            sugerindo trilhas de conhecimento personalizadas para cada colaborador através de algoritmos preditivos de competências.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-green-50/50 border border-green-200 rounded-3xl p-6 relative overflow-hidden"
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-green-600 shrink-0 mt-1" />
            <div>
              <h4 className="text-green-800 font-black uppercase text-xs tracking-widest mb-2">Curiosidade ODS</h4>
              <p className="text-slate-700 text-sm italic leading-relaxed">
                "O relatório da ONU de 2024 destaca que o uso responsável da Inteligência Artificial pode acelerar em até 80% 
                o alcance das metas dos ODS até 2030, especialmente nas áreas de educação e energia limpa."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
