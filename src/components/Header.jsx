const Header = () => {
    const handleReload = () => {
        window.location.reload()
    }

    return (
        <header className="bg-yellow-500 w-full py-8 px-10 shadow-lg border-b-2 border-yellow-600">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 items-center gap-8">
                
                <div className="flex justify-center md:justify-start overflow-visible">
                    <img 
                      src="src/assets/reactLogo.png" 
                      alt="React Logo" 
                      className="w-24 h-24" 
                    />
                </div>

                <div className="text-center flex flex-col items-center">
                    <h1 className="text-black text-3xl font-black uppercase tracking-tighter">
                        Llamada a <span className="text-yellow-900/50">API Externa</span>
                    </h1>
                    <p className="text-yellow-900 text-sm font-bold uppercase tracking-widest mt-1 opacity-80">
                        Realizada con React, Axios y Tailwind CSS
                    </p>
                    <button 
                        className="mt-4 bg-black text-yellow-500 font-black px-8 py-2.5 rounded-full uppercase tracking-tighter hover:scale-105 active:scale-95 transition-all shadow-xl hover:shadow-black/20" 
                        onClick={handleReload}
                    >
                        Recargar Datos
                    </button>
                </div>

                <div className="flex justify-center md:justify-end">
                    <img 
                      src="src/assets/Axios.svg" 
                      alt="Axios Logo" 
                      className="h-8 w-auto brightness-0" 
                    />
                </div>
            </div>
        </header>
    )
}

export default Header