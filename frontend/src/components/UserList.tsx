import { useState } from 'react';
import { useUserContext } from '../context/UserContext';
import UserCard from './UserCard';
import ConfirmDialog from './ConfirmDialog';
import LoadingSpinner from './LoadingSpinner';

function UserList() {
  const { users, loading, error, deleteUser } = useUserContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: number) => {
    try {
      await deleteUser(id);
      setDeleteConfirm(null);
    } catch {
      // Error is handled by context
    }
  };

  if (loading && users.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="user-list-container">
      <div className="search-bar">
        <input
          type="text"
          placeholder="搜索用户..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {filteredUsers.length === 0 ? (
        <div className="empty-state">
          <p>暂无用户数据</p>
        </div>
      ) : (
        <div className="user-grid">
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onDelete={() => setDeleteConfirm(user.id)}
            />
          ))}
        </div>
      )}

      {deleteConfirm && (
        <ConfirmDialog
          message="确定要删除此用户吗？此操作不可撤销。"
          onConfirm={() => handleDelete(deleteConfirm)}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  );
}

export default UserList;
