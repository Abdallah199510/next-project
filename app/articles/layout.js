
export const metadata = {
  title: "articlepage",
  
};

export default function({children}){
    
    return(
     
        <div>
           <h1>articles</h1>
           <div style={{
            marginTop:"4px",
            background:"blue",
            padding:"20px",
            borderRadius:"10px"
           }}>
            {children}
           </div>
        </div>
    )
}