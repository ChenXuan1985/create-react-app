import { Link } from 'react-router-dom';
import { User } from '../types/user';

interface UserCardProps {
  user: User;
  onDelete: (id: number) => void;
}

function UserCard({ user, onDelete }: UserCardProps) {
  return (
    <div className="user-card">
      <div className="user-card-header">
        <h3 className="user-name">{user.name}</h3>
        {user.age && <span className="user-age">{user.age} 岁</span>}
      </div>
      <div className="user-card-body">
        <p className="user-email">{user.email}</p>
        <p className="user-date">
          创建于: {new Date(user.createdAt).toLocaleDateString('zh-CN')}
        </p>
      </div>
      <div className="user-card-actions">
        <Link to={`/users/${user.id}`} className="btn btn-secondary">
          查看
        </Link>
        <Link to={`/users/${user.id}/edit`} className="btn btn-primary">
          编辑
        </Link>
        <button
          className="btn btn-danger"
          onClick={() => onDelete(user.id)}
        >
          删除
        </button>
      </div>
    </div>
  );
}

export default UserCard;
