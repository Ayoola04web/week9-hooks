import Counter from "./components/Counter";
import TodoList from "./components/TodoList";
import ProfileCard  from "./components/ProfileCard";
import SearchBox from "./components/SearchBox";

function App() {
  return (
    <div>
      <Counter />
      <hr/>

      <TodoList />
      <hr />

      <ProfileCard />
      <hr />

      <SearchBox />
    </div>
  );
  
}

export default App;
