import Header from "./components/Header"
import Entry from "./components/Entry"
import Data from "./data.js"
import './App.css';
export default function App(){
  const entry=Data.map((entry)=> {
    return(
    <Entry 
    key={entry.id}
    entry={entry}
/>
    )
  })
   return(
  <>
  <Header/>
  <main className="container">
   {entry}
  </main>
  </>
   )
  }