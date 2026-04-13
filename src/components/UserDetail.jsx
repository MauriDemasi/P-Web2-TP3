import { Mail, Phone, Globe, MapPin, Briefcase } from 'lucide-react'

const UserDetail = ({ user }) => {
  if (!user) return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xl p-10 text-center text-gray-400">
      Selecciona un usuario para ver sus detalles
    </div>
  )

  return (
    <div className="bg-orange-200 rounded-2xl border border-gray-200 shadow-xl 
    overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-yellow-500 h-24 relative">
        <div className="absolute -bottom-10 left-8 p-1 bg-white rounded-2xl shadow-lg border border-gray-100">
           <img
            src={`https://robohash.org/${user.id}.png?set=set1`}
            alt={user.name}
            className="w-24 h-24 bg-gray-50 rounded-xl object-contain"
          />
        </div>
      </div>

      <div className="pt-14 pb-8 px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">{user.name}</h2>
            <p className="text-gray-500 font-medium">@{user.username}</p>
          </div>
          <div className="flex">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700 uppercase tracking-wider">
              <Briefcase className="w-5 h-5 mr-4 "/> {user.company.name.split(' ')[0]}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          <div className="space-y-4">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Información de Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-600 hover:text-yellow-600 transition-colors">
                <Mail className="w-5 h-5 opacity-60" />
                <span className="text-sm font-medium">{user.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 hover:text-yellow-600 transition-colors">
                <Phone className="w-5 h-5 opacity-60" />
                <span className="text-sm font-medium">{user.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 hover:text-yellow-600 transition-colors">
                <Globe className="w-5 h-5 opacity-60" />
                <span className="text-sm font-medium underline underline-offset-4">{user.website}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Ubicación</h3>
            <div className="flex items-start gap-3 text-gray-600 h-full">
              <MapPin className="w-5 h-8 opacity-40 mt-0.5" />
              <div className="text-sm font-medium leading-relaxed">
                {user.address.street}, {user.address.suite}<br />
                {user.address.city}, {user.address.zipcode}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-gray-100 shadow-inner bg-gray-50">
           <iframe
              title={`map-${user.id}`}
              width="100%"
              className="filter grayscale-20 contrast-125 h-full"
              src={`https://maps.google.com/maps?q=${user.address.geo.lat},${user.address.geo.lng}&z=4&output=embed`}
              allowFullScreen
            ></iframe>
        </div>
      </div>
    </div>
  )
}

export default UserDetail
