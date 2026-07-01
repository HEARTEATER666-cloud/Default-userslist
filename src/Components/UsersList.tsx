import { useEffect, useState } from "react"
import { useUserStore } from "../Store/Store"
import UserCard from "./UserCard"
import UsersStats from "./UsersStats"
import Empty from "./Empty"


export default function UsersList() {

    const [input,setInput] = useState("")
    const [searchUser,setSearchUser] = useState("")
    const [filter,setFilter] = useState<"all" | "active" | "inactive">("all")
    const [sort,setSort] = useState<"unsorted" | "ascending" | "descending">("unsorted")

    const users = useUserStore((state) => state.users)

    const addUser = useUserStore((state) => state.addUser)
    const removeUser = useUserStore((state) => state.removeUser)
    const toggleUser = useUserStore((state) => state.toggleUser)
    const changeUserName = useUserStore((state) => state.changeUserName)
    const loadUsers = useUserStore((state) => state.loadUsers)
    const loading = useUserStore((state) => state.loading)
    const error = useUserStore((state) => state.error)

    const filteredUsers = users.filter((user) => (
        user.name.toLowerCase().includes(searchUser.toLowerCase())
    ))

    const finalUsers = users.filter((user) => {
        const matchesSearch = user.name.toLowerCase().includes(searchUser.toLowerCase())

        const matchesFilter = filter === "all" ? true : filter === "active" 
        ? user.active === true : !user.active

        return matchesSearch && matchesFilter
    })

    const sortAscending = [...finalUsers].sort((a,b) => a.name.localeCompare(b.name))
    const sortDescending = [...finalUsers].sort((a,b) => b.name.localeCompare(a.name))
        
    const displayedUsers = sort === "unsorted" ? finalUsers : sort === "ascending" ? 
    sortAscending : sort === "descending" ? sortDescending : finalUsers

    useEffect(() => {
        loadUsers()
    },[loadUsers])

    if (loading) return <div>...Loading</div>
    if (error) return <div>{error}</div>
    
    if (displayedUsers.length === 0) return <Empty/>

    return (
        <div className="flex flex-col gap-4 items-center mt-5 max-w-lg">
            {displayedUsers.map((user) => (
                <UserCard
                key = {user.id}
                user= {user}
                removeUser = {removeUser}
                toggleUser = {toggleUser}
                changeUserName={changeUserName}
                /> 
            ))}

            <input
            className="bg-green-100 rounded-3xl px-2 py-1 border focus:outline-none focus:ring-2" 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={() => {
            if (input.trim() === "") returna
            addUser(input); 
            setInput("")}}>Add</button>

            <input className="bg-purple-300 rounded-3xl px-2 py-1 border focus:outline-none focus:ring-2"
            value={searchUser}
            placeholder="Search User"
            onChange={(e) => setSearchUser(e.target.value)}
            />

            <button 
            className={filter === "all" ? "bg-sky-500 p-4 rounded-2xl" : "bg-sky-100 p-2 rounded-3xl"}
            onClick={() => setFilter("all")}>All</button>
            <button 
            className={filter === "active" ? "bg-green-500 p-4 rounded-2xl" : "bg-green-100 p-2 rounded-3xl"}
            onClick={() => setFilter("active")}>Active</button>
            <button 
            className={filter === "inactive" ? "bg-orange-500 p-4 rounded-2xl" : "bg-orange-100 p-2 rounded-3xl"}
            onClick={() => setFilter("inactive")}>Inactive</button>

            <button
            className={sort === "unsorted" ? "bg-sky-500 p-4 rounded-2xl" : "bg-sky-100 p-2 rounded-3xl"}
            onClick={() => setSort("unsorted")}>Unsorted</button>
            <button
            className={sort === "ascending"}
            onClick={() => setSort("ascending")}
            ></button>

            <UsersStats users={users}/>
        </div>       
    )
}