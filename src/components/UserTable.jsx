const UserTable = ({ users, onSelectUser }) => {

  const isEvenRow = (index) => index % 2 === 0


  return (
    <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm bg-white">
      <table className="w-full text-left border-collapse">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-xs text-center font-semibold text-gray-500 uppercase tracking-wider">Usuario</th>
            <th className="px-6 py-4 text-xs text-center font-semibold text-gray-500 uppercase tracking-wider">Contacto</th>
            <th className="px-6 py-4 text-xs text-center font-semibold text-gray-500 uppercase tracking-wider">Empresa</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {users.map((user) => {
            return (
              <tr 
                key={user.id} 
                onClick={() => onSelectUser(user)}
                className={`group cursor-pointer transition-colors 
                  ${isEvenRow(user.id) ? 'bg-yellow-200' : 'bg-orange-200'} text-start`}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className="w-15 h-20 rounded-full bg-yellow-500">
                        <img 
                          src={`https://robohash.org/${user.id}.png?set=set1`} 
                          alt={user.name} 
                          className="w-full h-full object-contain p-1 "
                        />
                      </div>
                      <div>
                        <div className={`text-lg font-semibold transition-colors`}>
                          {user.name}
                        </div>
                        <div className="text-lg text-gray-500 font-normal">@{user.username}</div>
                      </div>
                    </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-600">{user.email}</div>
                  <div className="text-xs text-gray-400 italic">{user.phone}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-600">{user.company.name}</div>
                  <div className="text-xs text-gray-400 italic">{user.company.bs}</div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  )
}

export default UserTable
