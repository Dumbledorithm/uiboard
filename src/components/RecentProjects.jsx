import {FiChevronRight} from 'react-icons/fi';
export default function RecentProjects(){

    const projects = [
     {
      title: "UI Designer",
      tags: ["Paid", "Remote", "Part-time"],
      desc: "Develop the interface and experience for web applications. Work closely with product and UX teams...",
      location: "New York, USA",
      time: "2 days ago",
      color: "bg-blue-500"
    },
    {
      title: "Product Designer",
      tags: ["Not Paid"],
      desc: "Craft intuitive product experiences and collaborate with cross-functional teams...",
      location: "London, UK",
      time: "3 days ago",
      color: "bg-purple-500"
    }
  ];
    return(
        <>
        <div className="bg-white rounded-3xl p-6 shadow-sm ">
            <h2 className="text-2xl font-semibold mb-6">Recent Projects</h2>

            <div className="space-y-6">
                {projects.map((p,i)=>(
                    <div key={i} className="flex gap-4">
                        <div className={`w-12 h-12 rounded-xl ${p.color}`}/>

                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <h3 className="text-lg font-semibold">{p.title}</h3>
                                <FiChevronRight className="text-xl text-gray-500"/>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {p.tags.map((tag,index)=>(
                                <span 
                                    key={index}
                                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                                >{tag}
                                </span>
                            ))}

                        </div>

                        <p className="text-gray-500 text-sm mt-3">
                            {p.desc}
                        </p>


                        <div className="flex items-center gap-3 text-sm text-gray-500 mt-4">
                            <span>{p.location}</span>
                            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                            <span>{p.time}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        </>
    )
}