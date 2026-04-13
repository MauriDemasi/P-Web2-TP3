const UserTableSkeleton = () => {
  return (
    <div className="overflow-x-auto border border-gray-100 rounded-xl shadow-sm bg-white">
      <table className="w-full text-left border-collapse">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            <th className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-24"></div></th>
            <th className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-16"></div></th>
            <th className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-20"></div></th>
            <th className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-12"></div></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {[...Array(5)].map((_, i) => (
            <tr key={i}>
              <td className="px-6 py-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-100 rounded w-32"></div>
                    <div className="h-3 bg-gray-50 rounded w-20"></div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-6"><div className="h-5 bg-gray-100 rounded-full w-16"></div></td>
              <td className="px-6 py-6"><div className="h-4 bg-gray-100 rounded w-24"></div></td>
              <td className="px-6 py-6"><div className="h-4 bg-gray-100 rounded w-8"></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserTableSkeleton
