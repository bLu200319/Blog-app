import Sidebar from "@/components/admincomponent/Sidebar";


export default function Layout({children}){
    return(
        <>
        <div className="flex">
            <Sidebar/>
        </div>
        
        {children}
        </>
    )
}