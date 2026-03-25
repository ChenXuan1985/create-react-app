import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { Button, Card, Badge, Alert, Loading, ConfirmModal } from './ui';
import { User } from '../types/user';

const UserCard = ({ user, onDelete }: { user: User; onDelete: (user: User) => void }) => {
  return (
    <Card hover className="h-full flex flex-col">
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
            <p className="text-sm text-gray-500 mt-0.5">{user.email}</p>
          </div>
          <Badge variant="default" size="sm">ID: {user.id}</Badge>
        </div>
        
        <div className="space-y-2 mt-4">
          {user.age !== undefined && (
            <div className="flex items-center text-sm text-gray-600">
              <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {user.age} 岁
            </div>
          )}
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {new Date(user.createdAt).toLocaleDateString('zh-CN')}
          </div>
        </div>
      </div>
      
      <div className="px-5 py-4 bg-gray-50 border-t border-gray-100 flex gap-2">
        <Link to={`/user/${user.id}`} className="flex-1">
          <Button variant="secondary" size="sm" className="w-full">
            查看
          </Button>
        </Link>
        <Link to={`/edit/${user.id}`} className="flex-1">
          <Button variant="primary" size="sm" className="w-full">
            编辑
          </Button>
        </Link>
        <Button 
          variant="danger" 
          size="sm" 
          className="flex-1"
          onClick={() => onDelete(user)}
        >
          删除
        </Button>
      </div>
    </Card>
  );
};

const SearchBar = ({ 
  value, 
  onChange, 
  resultCount, 
  totalCount 
}: { 
  value: string; 
  onChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
}) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 w-full max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="搜索用户姓名、邮箱或ID..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
          />
          {value && (
            <button
              onClick={() => onChange('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
        
        <div className="text-sm text-gray-500">
          显示 <span className="font-medium text-gray-900">{resultCount}</span> / {totalCount} 个用户
        </div>
      </div>
    </div>
  );
};

const EmptyState = ({ hasSearch }: { hasSearch: boolean }) => (
  <div className="text-center py-16">
    <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
      <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    </div>
    <h3 className="text-lg font-medium text-gray-900 mb-2">
      {hasSearch ? '未找到匹配的用户' : '暂无用户数据'}
    </h3>
    <p className="text-gray-500 mb-6">
      {hasSearch 
        ? '请尝试调整搜索关键词' 
        : '开始创建您的第一个用户吧'}
    </p>
    {!hasSearch && (
      <Link to="/create">
        <Button leftIcon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        }>
          创建用户
        </Button>
      </Link>
    )}
  </div>
);

const UserList = () => {
  const { 
    filteredUsers, 
    users,
    loading, 
    error, 
    operationLoading,
    filters,
    fetchUsers, 
    deleteUser, 
    clearError,
    setSearchQuery,
  } = useUserStore();
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleDeleteClick = (user: User) => {
    setUserToDelete(user);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (userToDelete) {
      const success = await deleteUser(userToDelete.id);
      if (success) {
        setDeleteModalOpen(false);
        setUserToDelete(null);
      }
    }
  };

  if (loading && users.length === 0) {
    return <Loading text="加载用户数据中..." />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">用户管理系统</h1>
            <p className="mt-1 text-sm text-gray-500">管理您的用户数据，支持创建、编辑、删除和搜索</p>
          </div>
          <Link to="/create">
            <Button 
              size="lg"
              leftIcon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              }
            >
              新建用户
            </Button>
          </Link>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6">
            <Alert variant="error" onClose={clearError}>
              {error}
            </Alert>
          </div>
        )}

        {/* Search Bar */}
        <SearchBar 
          value={filters.searchQuery}
          onChange={setSearchQuery}
          resultCount={filteredUsers.length}
          totalCount={users.length}
        />

        {/* User Grid */}
        {filteredUsers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map((user) => (
              <UserCard 
                key={user.id} 
                user={user} 
                onDelete={handleDeleteClick}
              />
            ))}
          </div>
        ) : (
          <Card>
            <EmptyState hasSearch={!!filters.searchQuery} />
          </Card>
        )}

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          isOpen={deleteModalOpen}
          onClose={() => {
            setDeleteModalOpen(false);
            setUserToDelete(null);
          }}
          onConfirm={handleConfirmDelete}
          title="确认删除"
          message={userToDelete 
            ? `您确定要删除用户 "${userToDelete.name}" 吗？此操作不可撤销。` 
            : ''}
          confirmText="删除"
          cancelText="取消"
          isLoading={operationLoading}
          variant="danger"
        />
      </div>
    </div>
  );
};

export default UserList;
