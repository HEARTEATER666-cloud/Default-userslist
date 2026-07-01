type StatsCardProps = {
    title: string,
    value: number
}



export default function StatsCard({title,value}: StatsCardProps) {

    return (
        <div className="flex-1 items-center bg-green-100 p-6 border rounded-2xl shadow-sm">
            <div className="flex flex-col gap-2">
            <span className="text-sm text-orange-500">{title}</span>
            <span className="font-bold text-3xl">{value}</span>
            </div>
        </div>
    )
    
}