
export default async function AppPage({params}:{params :{id : string}}){
    const { id } =await params
    return (
        <div className="flex h-full w-full">
            <aside className="bg-red-500 w-1/6 h-full">{id}</aside>
            <section className="bg-blue-500 w-5/6">this is {id}</section>
        </div>
    )
}