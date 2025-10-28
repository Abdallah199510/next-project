import Postdetails from "@/app/components/postdetails";
import { Suspense } from "react";

export default async function Postdetailpage({params}){
    const postId=params.postId

    const loadingJsx=(
        <div>
            <h1>Loading...</h1>
        </div>
    )
    return(
        <div style={{padding :"20px"}}>
            <h1>post details</h1>
            <Suspense fallback={loadingJsx}>
           <Postdetails postId={postId}/>
           </Suspense>
        </div>
    )
}