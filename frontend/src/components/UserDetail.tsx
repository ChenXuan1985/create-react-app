import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { Button, Card, Badge, Alert, Loading, ConfirmModal } from './ui';

const UserDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    currentUser, 
    loading, 
    operationLoading,
    error, 
    fetchUser, 
    deleteUser, 
    clearError 
  } = useUserStore();
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  useEffect(() => {
    if (id) {
      fetchUser(Number(id));
    }
  }, [id, fetchUser]);

  const handleDelete = async () => {
    if (currentUser) {
      const success = await deleteUser(currentUser.id);
      if (success) {
        navigate('/');
      }
    }
  };

  if (loading) {
    return <Loading text="加载用户详情..." />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Alert variant="error" onClose={clearError}>
            {error}
          </Alert>
          <div className="mt-4 text-center">
            <Link to="/">
              <Button variant="secondary">返回列表</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">用户不存在</h2>
          <p className="text-gray-500 mb-6">该用户可能已被删除或ID无效</p>
          <Link to="/">
            <Button variant="primary">返回列表</Button>
          </Link>
        </div>
      </div>
    );
  }

  const InfoRow = ({ 
    label, 
    value, 
    icon 
  }: { 
    label: string; 
    value: React.ReactNode; 
    icon?: React.ReactNode;
  }) => (
    <div className="flex items-start py-4 border-b border-gray-100 last:border-b-0">
      <div className="flex items-center w-32 text-sm text-gray-500">
        {icon && <span className="mr-2">{icon}</span>}
        {label}
      </div>
      <div className="flex-1 text-sm font-medium text-gray-900">{value}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            返回列表
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{currentUser.name}</h1>
              <p className="mt-1 text-sm text-gray-500">用户详情</p>
            </div>
            <div className="flex gap-3">
              <Link to={`/edit/${currentUser.id}`}>
                <Button 
                  variant="primary"
                  leftIcon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  }
                >
                  编辑
                </Button>
              </Link>
              <Button 
                variant="danger"
                onClick={() => setDeleteModalOpen(true)}
                leftIcon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                }
              >
                删除
              </Button>
            </div>
          </div>
        </div>

        {/* User Info Card */}
        <Card>
          <div className="p-6">
            {/* User Badge */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">
                  {currentUser.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{currentUser.name}</h2>
                <Badge variant="primary" size="sm">ID: {currentUser.id}</Badge>
              </div>
            </div>

            {/* Info Rows */}
            <InfoRow
              label="邮箱"
              value={currentUser.email}
              icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
            />

            {currentUser.age !== undefined && (
              <InfoRow
                label="年龄"
                value={`${currentUser.age} 岁`}
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
              />
            )}

            <InfoRow
              label="创建时间"
              value={new Date(currentUser.createdAt).toLocaleString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
              icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
            />

            <InfoRow
              label="更新时间"
              value={new Date(currentUser.updatedAt).toLocaleString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
              icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              }
            />
          </div>
        </Card>

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          isOpen={deleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDelete}
          title="确认删除"
          message={`您确定要删除用户 "${currentUser.name}" 吗？此操作不可撤销。`}
          confirmText="删除"
          cancelText="取消"
          isLoading={operationLoading}
          variant="danger"
        />
      </div>
    </div>
  );
};

export default UserDetail;
