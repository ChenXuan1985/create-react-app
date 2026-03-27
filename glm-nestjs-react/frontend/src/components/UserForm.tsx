import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useUserContext } from '../context/UserContext';
import { CreateUserDto, UpdateUserDto } from '../types/user';

interface FormErrors {
  name?: string;
  email?: string;
  age?: string;
}

function UserForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { users, createUser, updateUser, loading, error } = useUserContext();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<CreateUserDto>({
    name: '',
    email: '',
    age: undefined,
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (isEdit && id) {
      const user = users.find((u) => u.id === parseInt(id));
      if (user) {
        setFormData({
          name: user.name,
          email: user.email,
          age: user.age,
        });
      }
    }
  }, [id, isEdit, users]);

  const validateForm = (): boolean => {
    const errors: FormErrors = {};

    if (!formData.name.trim()) {
      errors.name = '姓名不能为空';
    } else if (formData.name.length < 2 || formData.name.length > 50) {
      errors.name = '姓名长度应为 2-50 个字符';
    }

    if (!formData.email.trim()) {
      errors.email = '邮箱不能为空';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = '邮箱格式不正确';
    }

    if (formData.age !== undefined) {
      if (formData.age < 0 || formData.age > 150) {
        errors.age = '年龄应在 0-150 之间';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      if (isEdit && id) {
        const updateData: UpdateUserDto = {};
        if (formData.name) updateData.name = formData.name;
        if (formData.email) updateData.email = formData.email;
        if (formData.age !== undefined) updateData.age = formData.age;
        await updateUser(parseInt(id), updateData);
      } else {
        await createUser(formData);
      }
      navigate('/');
    } catch {
      // Error is handled by context
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'age' ? (value ? parseInt(value) : undefined) : value,
    }));
    setFormErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  return (
    <div className="form-container">
      <h2 className="form-title">{isEdit ? '编辑用户' : '创建用户'}</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="name">姓名 *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={formErrors.name ? 'input-error' : ''}
            placeholder="请输入姓名"
          />
          {formErrors.name && (
            <span className="error-text">{formErrors.name}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">邮箱 *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={formErrors.email ? 'input-error' : ''}
            placeholder="请输入邮箱"
          />
          {formErrors.email && (
            <span className="error-text">{formErrors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="age">年龄</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age ?? ''}
            onChange={handleChange}
            className={formErrors.age ? 'input-error' : ''}
            placeholder="请输入年龄"
            min="0"
            max="150"
          />
          {formErrors.age && (
            <span className="error-text">{formErrors.age}</span>
          )}
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/')}
          >
            取消
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? '提交中...' : isEdit ? '更新' : '创建'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default UserForm;
