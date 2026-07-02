import Counter from './components/Counter';
import TodoList from './components/TodoList';
import ProfileCard from './components/ProfileCard';
import SearchBox from './components/SearchBox';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Week 9 — React Hooks</h1>
        <p className="app-subtitle">useState · useEffect · useRef</p>
      </header>
      <main className="grid">
        <Counter />
        <TodoList />
        <ProfileCard />
        <SearchBox />
      </main>
    </div>
  );
}

export default App;
