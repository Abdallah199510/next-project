import Todo from "../components/todo";
import Link from "next/link";
export default async function Posts() {

  const response= await fetch("https://jsonplaceholder.typicode.com/posts",
    // {
    //   cache: 'force-cache'  (ssg)
    // }
     // {
    //   cache: 'no-store'  (ssr)
    // }
     {
       next:{
              revalidate:60
       }
     }

  );
  const posts= await response.json();

  const postsJSX=posts.map((post)=>{
    return(
      <Link href={`/posts/${post.id}`} style={{width: "70%"}}>
      <div style={{width: "100%",padding: "10px", borderRadius:"10px",backgroundColor:"white",marginTop:"10px"}}>
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      </div>
      </Link>
    )
  })
  return (
    <div style={{backgroundColor:"black"}}>
      <h1>Posts Page</h1>
      <div style={{
        display:"flex",
        justifyContent:"center"
        ,alignItems:"center",
        flexDirection:"column"
      }}>
        {postsJSX}
      </div>
      <p>This is my posts page.</p>
    
    </div>
  );
}

