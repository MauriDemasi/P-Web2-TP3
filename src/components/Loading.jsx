const Loading = () => {

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-50 overflow-hidden font-poppins">
      {/* Container with subtle glow */}
      <div className="relative flex justify-center items-center">
        {/* Exterior Rotating Gradient Border (Yellow/Orange) */}
        <div className="absolute w-36 h-36 rounded-full animate-spin border-4 border-transparent border-t-yellow-500 border-r-yellow-600 opacity-80"></div>
        
        {/* Central Pulsing Core */}
        <div className="w-24 h-24 rounded-full bg-yellow-500/10 animate-pulse blur-[1px]"></div>
        
        {/* Center Loading Icon */}
        <div className="absolute flex flex-col items-center">
          <span className="text-4xl text-yellow-500">⚡</span>
        </div>
      </div>

      {/* Text with Yellow Accent */}
      <div className="mt-12 text-center text-gray-900">
        <h2 className="text-2xl font-black uppercase tracking-tighter">
          Cargando <span className="text-yellow-600">Usuarios</span>
        </h2>
        <p className="text-gray-400 text-xs mt-2 font-bold tracking-[0.2em] uppercase">
          Sincronizando datos...
        </p>
      </div>
    </div>
  )
}

export default Loading
