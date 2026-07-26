
'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

export function Profile() {
  return (
    <div className="flex flex-col items-center mb-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative group"
      >
        {/* Glow effect */}
        <div className="absolute -inset-2 bg-gradient-to-r from-primary-blue to-primary-purple rounded-full blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
        
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl"
        >
          <Image
            src="https://firebasestorage.googleapis.com/v0/b/hhiagocombr.firebasestorage.app/o/hiago%2Fbr.jpg?alt=media&token=d551d0e3-741c-42df-9a46-18e5528cc46b"
            alt="Hiago"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        
        <div className="absolute -bottom-1 -right-1 flex items-center gap-1.5 bg-[#09090B] border border-white/10 px-2.5 py-1 rounded-full shadow-lg z-20">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-[10px] font-bold text-white/90">Online</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center mt-6"
      >
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Hiago</h1>
        <p className="text-white/60 font-medium mb-1">Ativista e Desenvolvedor</p>
        <p className="text-sm text-white/40">
          Vice-presidente da{' '}
          <a
            href="https://desafios.ong.br"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-blue hover:text-primary-purple transition-colors font-semibold underline decoration-primary-blue/30 underline-offset-4"
          >
            ONG Desafios
          </a>
        </p>
      </motion.div>
    </div>
  );
}
