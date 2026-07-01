import StatsCard from "./StatsCard";
import type { User } from "../Store/Store";

type UserStatsProps = {
    users: User[],
}

export default function UsersStats({
    users,
}: UserStatsProps) {

    const activeUsersCount = users.filter((user) => (
        user.active
    )).length

    const inactiveUsersCount = users.filter((user) => (
        !user.active
    )).length

    const totalUsersCount = users.length

    return (
        <div className="flex gap-4">
        <StatsCard title="Active Users : " value={activeUsersCount}/>
        <StatsCard title="Inactive Users : " value={inactiveUsersCount}/>
        <StatsCard title="Total Users : " value={totalUsersCount}/>
        
        </div>
    )
}