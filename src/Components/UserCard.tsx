import { useState } from "react";
import { useUserStore, type User } from "../Store/Store";

type UserCardProps = {
    user: User,
    removeUser: (id: number) => void,
    toggleUser: (id: number) => void,
    changeUserName: (id: number, newName: string) => void,
}

export default function UserCard({
    user,
    removeUser,
    toggleUser,
    changeUserName
}: UserCardProps) {

    const [isEditing, setisEditing] = useState(false)
    const [editValue, setEditValue] = useState("")

    return (
        <div className="flex items-center gap-4 bg-blue-200 rounded-3xl shadow-md p-4 w-full font-medium">
                    <div className="flex flex-1 sm:flex-row gap-2">
                    <button 
                    className="transition duration-300 bg-red-500 hover:bg-sky-700 px-3 py-1 rounded" 
                    onClick={() => removeUser(user.id)}>
                    Remove
                    </button>
                    <button
                    className="transition duration-300 bg-sky-500 hover:bg-sky-700 px-3 py-1 rounded" 
                    onClick={() => {setisEditing(true);setEditValue(user.name)}}>Edit</button>
                    {isEditing ? (
                        <>
                        <input 
                        className="bg-red-100 rounded-3xl"
                        value={editValue} 
                        onChange={(e) => setEditValue(e.target.value)}
                        />
                        <button 
                        className="transition duration-300 bg-green-500 hover:bg-green-700 rounded"
                        onClick={() => {changeUserName(user.id, editValue); setisEditing(false); setEditValue("")}}>Save</button>
                        <button 
                        className="transition duration-300 bg-orange-500 hover:bg-orange-700 rounded"
                        onClick={() => {setisEditing(false);setEditValue("")}}>Cancel</button>
                        </>
                    ) : (
                        <span>{user.name}</span>
                    )}
                    
                    <button onClick={() => toggleUser(user.id)}

                    className={user.active ? "transition duration-300 bg-green-500 text-white px-2 py-1 rounded" : "transition duration-300 bg-red-500 text-white px-2 py-1 rounded"}>
                    Toggle
                    </button>
                    </div>
                </div>
            )}