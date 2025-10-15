// "use client"

// import { Button } from "@/components/ui/button"
// import { MessageCircle, Shield, Users, TrendingUp } from "lucide-react"

// export function Hero() {
//   const scrollToForm = () => {
//     document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" })
//   }

//   return (
//     <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 bg-gradient-to-br from-[#002840] via-[#003B55] to-[#004d6b] text-white overflow-hidden">
//       <div className="absolute inset-0 opacity-[0.02]">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400 rounded-full blur-3xl" />
//         <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400 rounded-full blur-3xl" />
//       </div>

//       <div className="container mx-auto px-4 relative z-10">
//         <div className="max-w-4xl mx-auto text-center">
//           <div className="flex flex-wrap justify-center gap-2 mb-6 md:mb-8">
//             <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs md:text-sm font-medium border border-white/20">
//               <Shield className="w-3.5 h-3.5 md:w-4 md:h-4" />
//               <span>10 años</span>
//             </div>
//             <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs md:text-sm font-medium border border-white/20">
//               <Users className="w-3.5 h-3.5 md:w-4 md:h-4" />
//               <span>+20 aseguradoras</span>
//             </div>
//             <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs md:text-sm font-medium border border-white/20">
//               <TrendingUp className="w-3.5 h-3.5 md:w-4 md:h-4" />
//               <span>Mejores precios</span>
//             </div>
//           </div>

//           <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-balance leading-tight">
//             Tu seguro ideal,
//             <br className="hidden sm:inline" /> en minutos
//           </h1>

//           <p className="text-base sm:text-lg md:text-xl text-white/90 mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed">
//             Comparamos opciones de múltiples aseguradoras para encontrar tu cobertura perfecta al mejor precio
//           </p>

//           <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8 md:mb-12">
//             <Button
//               size="lg"
//               onClick={scrollToForm}
//               className="w-full sm:w-auto bg-white text-[#003B55] hover:bg-gray-100 font-semibold text-base md:text-lg h-12 md:h-14 px-8 md:px-10 shadow-xl transition-transform hover:scale-105"
//             >
//               Cotizar gratis
//             </Button>
//             <Button
//               size="lg"
//               variant="outline"
//               asChild
//               className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-[#003B55] font-semibold text-base md:text-lg h-12 md:h-14 px-8 md:px-10 bg-white/5 backdrop-blur-sm transition-transform hover:scale-105"
//             >
//               <a
//                 href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro%20desde%20la%20web."
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <MessageCircle className="mr-2 h-5 w-5" />
//                 WhatsApp
//               </a>
//             </Button>
//           </div>

//           <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 text-xs md:text-sm text-white/80">
//             <div className="flex items-center gap-1.5">
//               <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
//                 <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
//               </svg>
//               <span className="font-medium">5,000+ clientes</span>
//             </div>
//             <div className="w-px h-4 bg-white/30" />
//             <div className="flex items-center gap-1.5">
//               <MessageCircle className="w-4 h-4" />
//               <span className="font-medium">Atención personalizada</span>
//             </div>
//             <div className="w-px h-4 bg-white/30 hidden sm:block" />
//             <div className="hidden sm:flex items-center gap-1.5">
//               <Shield className="w-4 h-4" />
//               <span className="font-medium">Sin compromiso</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
