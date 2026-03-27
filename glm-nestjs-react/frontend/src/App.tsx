import { Routes, Route, Link } from 'react-router-dom';
import UserList from './components/UserList';
import UserDetail from './components/UserDetail';
import UserForm from './components/UserForm';

function App() {
  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="logo">
          用户管理系统
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">
            用户列表
          </Link>
          <Link to="/users/new" className="nav-link btn-primary">
            添加用户
          </Link>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/users/new" element={<UserForm />} />
          <Route path="/users/:id" element={<UserDetail />} />
          <Route path="/users/:id/edit" element={<UserForm />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>NestJS + React 全栈用户管理系统</p>
      </footer>
    </div>
  );
}

export default App;
