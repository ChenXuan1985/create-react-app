import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { Button, Card, Input, Alert, Loading } from './ui';
import { CreateUserDto, UpdateUserDto } from '../types/user';
import { validateForm, validationRules, ValidationErrors } from '../utils/validation';

interface FormData {
  name: string;
  email: string;
  age: string;
}

const initialFormData: FormData = {
  name: '',
  email: '',
  age: '',
};

const UserForm = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { users, createUser, updateUser, loading, operationLoading, error, clearError } = useUserStore();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [formErrors, setFormErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Load user data for edit mode
  useEffect(() => {
    if (isEdit && id) {
      const user = users.find((u) => u.id === Number(id));
      if (user) {
        setFormData({
          name: user.name,
          email: user.email,
          age: user.age?.toString() || '',
        });
      }
    }
  }, [isEdit, id, users]);

  // Validate single field
  const validateField = useCallback((name: keyof FormData, value: string): string | undefined => {
    switch (name) {
      case 'name':
        return validationRules.name.custom?.(value) || 
               (!value.trim() ? '请输入用户名' : 
                value.length < 2 ? '用户名至少需要2个字符' :
                value.length > 50 ? '用户名最多50个字符' :
                !/[\u4e00-\u9fa5a-zA-Z]/.test(value) ? '姓名必须包含中文或英文字符' : undefined);
      case 'email':
        return !value.trim() ? '请输入邮箱' :
               !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '请输入有效的邮箱地址' :
               validationRules.email.custom?.(value);
      case 'age':
        return validationRules.age.custom?.(value);
      default:
        return undefined;
    }
  }, []);

  // Handle field change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Validate on change if field was touched
    if (touched[name]) {
      const error = validateField(name as keyof FormData, value);
      setFormErrors((prev) => ({ ...prev, [name]: error }));
    }
    
    // Clear global error
    if (error) clearError();
  };

  // Handle field blur
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name as keyof FormData, value);
    setFormErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  // Validate all fields
  const validateAllFields = (): boolean => {
    const errors: ValidationErrors = {};
    
    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) errors[key] = error;
    });
    
    setFormErrors(errors);
    setTouched({ name: true, email: true, age: true });
    return Object.keys(errors).length === 0;
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!validateAllFields()) {
      return;
    }

    const data: CreateUserDto | UpdateUserDto = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      ...(formData.age && { age: Number(formData.age) }),
    };

    let success: boolean;
    if (isEdit && id) {
      success = await updateUser(Number(id), data as UpdateUserDto);
    } else {
      success = await createUser(data as CreateUserDto);
    }

    if (success) {
      navigate('/');
    }
  };

  // Handle cancel
  const handleCancel = () => {
    if (window.confirm('确定要取消吗？未保存的更改将丢失。')) {
      navigate('/');
    }
  };

  if (loading && isEdit) {
    return <Loading text="加载用户数据..." />;
  }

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
          <h1 className="text-3xl font-bold text-gray-900">
            {isEdit ? '编辑用户' : '创建新用户'}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {isEdit ? '修改用户信息' : '填写以下信息创建新用户'}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6">
            <Alert variant="error" onClose={clearError}>
              {error}
            </Alert>
          </div>
        )}

        {/* Form */}
        <Card>
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Name Field */}
            <Input
              label="用户名"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.name ? formErrors.name : undefined}
              placeholder="请输入用户名（2-50个字符）"
              required
              helperText="支持中文、英文，至少2个字符"
            />

            {/* Email Field */}
            <Input
              label="邮箱"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email ? formErrors.email : undefined}
              placeholder="请输入邮箱地址"
              required
              helperText="例如：user@example.com"
            />

            {/* Age Field */}
            <Input
              label="年龄"
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.age ? formErrors.age : undefined}
              placeholder="请输入年龄（可选）"
              min="0"
              max="150"
              helperText="0-150之间的整数"
            />

            {/* Form Actions */}
            <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCancel}
                disabled={operationLoading}
              >
                取消
              </Button>
              <Button
                type="submit"
                isLoading={operationLoading}
                leftIcon={
                  !operationLoading && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )
                }
              >
                {isEdit ? '保存更改' : '创建用户'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default UserForm;
