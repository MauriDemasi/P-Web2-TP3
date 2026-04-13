import { useState, useEffect } from 'react'
import axios from 'axios'
import Loading from './Loading'
import UserTable from './UserTable'
import UserDetail from './UserDetail'
import UserTableSkeleton from './UserTableSkeleton'


const UserList = () => {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const simulateDelay = () => {
    return new Promise((resolve) => setTimeout(resolve, 1500))
  }

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users')
      await simulateDelay()
      setUsers(response.data)
      console.log(response.data)
      setFilteredUsers(response.data)
      if (response.data.length > 0) {
        setSelectedUser(response.data[0])
      }
    } catch (error) {
      console.error("Error fetching users:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {

  }, [users])

  if (loading && users.length === 0) {
    return <Loading />
  }

  return (
    <div className="mx-auto sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
        
        <section className="xl:col-span-8 space-y-6">
          <div className="bg-white rounded-xl shadow-2xl shadow-gray-200/50 overflow-hidden">
            {loading ? (
              <UserTableSkeleton />
            ) : (
              <UserTable 
                users={filteredUsers} 
                selectedUserId={selectedUser?.id} 
                onSelectUser={(u) => setSelectedUser(u)} 
              />
            )}
          </div>
        </section>

        <aside className="xl:col-span-4 sticky top-10 space-y-4">
          <UserDetail user={selectedUser} />
        </aside>

      </div>
    </div>
  )
}

export default UserList