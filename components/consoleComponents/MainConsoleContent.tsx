"use client"
import { useState } from "react";
import { CreateAppModal } from "./CreateAppModal";

export default function ConsoleContent() {
    const [isOpen, setIsOpen] = useState(false)
    // TODO fetch this data from your database.
    const apps = [
       { name: 'My First App', description: 'This is a sample application to show how the console looks.' },
       { name: 'Another Cool Project', description: 'A description for another great app.' },
   ];
   return (
       <main className="container">
               {/* //TODO developer name  */}
               <h1 className="text-4xl font-bold text-primary ">Welcome, Nabil</h1>
               <p className="w-2/3 font-semibold py-3">you can create new application <br /> to start using Nuble Trust authentication and authorization,<br /> or use the existing applications to manage them</p>
               <div className="flex itmes-center justify-between mt-10">
                   <section className="w-2/5 px-4 py-3 mt-4 rounded-md">
                       <h2 className="font-bold text-sm">Your Applications</h2>
                       <div>
                           {
                               (apps?.length > 0 ? apps.map((app) => (
                                   <div key={app.name} className="bg-secondary px-5 py-5 mt-4 rounded-md cursor-pointer select-none">
                                       <h1 className="text-blue font-semibold">{app.name}</h1>
                                       <p className="text-xs">{app.description}</p>
                                   </div>
                               )) : <p className="text-xs mt-4">create your first application <br />to start using Nuble Trust authentication and authorization</p>)
                           }
                       </div>
                   </section>
                   <section className="mt-4 w-2/5 ">
                   <CreateAppModal isOpen={isOpen} onClose={() => { setIsOpen(false) }}/>
                       <h2 className="font-semibold text-sm">Create New Application</h2>
                       <div className="bg-secondary px-5 py-8 mt-4 rounded-md cursor-pointer select-none" onClick={() => { setIsOpen(true) }}>
                           <h1 className="font-semibold text-white">Create New Application</h1>
                           <p className="text-xs">start using Nuble Trust authentication and authorization</p>
                       </div>
                   </section>
               </div>
           </main>
   );
}

