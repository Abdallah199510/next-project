import Link from "next/link";
export default function articles() {
  return (
    <div>
      <h1>article Page</h1>
      <p>This is my article page.</p>
      <Link href="/posts">
      <button>take me to posts</button></Link>
    </div>
  );
}