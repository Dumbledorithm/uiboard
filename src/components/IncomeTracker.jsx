export default function IncomeTracker(){
    const days = [
        {label:'S',amount:900},
        {label:'M',amount:1200},
        {label:'T',amount:2526},
        {label:'W',amount:1440},
        {label:'T',amount:4000},
        {label:'F',amount:2000},
        {label:'S',amount:1900}
    ]
    return(
        <>
        <div className="bg-white rounded-3xl mt-3 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold tracking-tight">Income Tracker</h2>
                <select className="px-3 py-2 rounded-xl bg-gray-100 text-sm">
                    <option>Week</option>
                    <option>Month</option>
                </select>
            </div>

            <p className="text-gray-500 text-sm mb-6">
                Track changes in income over time and access detailed data...
            </p>

            {/*Bar chart*/}
            <div className="flex items-end justify-between h-40">
                {days.map((d,i)=>(
                    <div key={i} className="flex flex-col items-center">
                    <div 
                        className="w-2 rounded-full bg-blue-400"
                        style={{height:`${d.amount/50}px`}}
                    >
                    </div>
                    <span className="mt-3 text-gray-600 text-sm">{d.label}</span>
                    </div>
                ))}

            </div>

            {/*Footer*/}
            <div className="mt-6">
                <h3 className="text-xl font-semibold text-green-600">+20%</h3>
                <p className="text-gray-500 text-sm">
                    This week's income is higher than last week's
                </p>

            </div>
        </div>
        </>
    )
}