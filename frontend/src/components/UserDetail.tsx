import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { userApi } from '../api/userApi';
import { User } from '../types/user';
import { useUserContext } from '../context/UserContext';
import ConfirmDialog from './ConfirmDialog';
import LoadingSpinner from './LoadingSpinner';

function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { deleteUser } = useUserContext();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await userApi.getById(parseInt(id));
        setUser(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  const handleDelete = async () => {
    if (!id) return;
    try {
      await deleteUser(parseInt(id));
      navigate('/');
    } catch {
      // Error is handled by context
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-message">{error}</div>;
  if (!user) return <div className="error-message">用户不存在</div>;

  return (
    <div className="user-detail-container">
      <div className="user-detail-card">
        <h2 className="user-detail-title">{user.name}</h2>
        
        <div className="user-detail-info">
          <div className="info-item">
            <span className="info-label">ID:</span>
            <span className="info-value">{user.id}</span>
          </div>
          <div className="info-item">
            <span className="info-label">邮箱:</span>
            <span className="info-value">{user.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">年龄:</span>
            <span className="info-value">{user.age ?? '未设置'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">创建时间:</span>
            <span className="info-value">
              {new Date(user.createdAt).toLocaleString('zh-CN')}
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">更新时间:</span>
            <span className="info-value">
              {new Date(user.updatedAt).toLocaleString('zh-CN')}
            </span>
          </div>
        </div>

        <div className="user-detail-actions">
          <Link to="/" className="btn btn-secondary">
            返回列表
          </Link>
          <Link to={`/users/${user.id}/edit`} className="btn btn-primary">
            编辑
          </Link>
          <button
            className="btn btn-danger"
            onClick={() => setShowConfirm(true)}
          >
            删除
          </button>
        </div>
      </div>

      {showConfirm && (
        <ConfirmDialog
          message="确定要删除此用户吗？此操作不可撤销。"
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}

export default UserDetail;
