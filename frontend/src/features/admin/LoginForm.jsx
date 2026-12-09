import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUiStore } from '../../stores/uiStore';
import { Button } from '../../components/ui/button';
import { Input, Select } from '../../components/ui/input';
import { loginSchema } from './loginSchema';

const DEMO_USERS = {
  ABC: { username: 'ABC', password: '123', role: 'gramsevak' },
  XYZ: { username: 'XYZ', password: '456', role: 'clerk' },
};

export function LoginForm({ onSuccess }) {
  const { t } = useTranslation('admin');
  const navigate = useNavigate();
  const setDemoAdminUser = useUiStore((s) => s.setDemoAdminUser);
  const [authError, setAuthError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      role: 'gramsevak',
      username: '',
      password: '',
    },
  });

  const usernameField = register('username');

  const handleUsernameChange = (e) => {
    usernameField.onChange(e);
    setAuthError('');
    const matched = DEMO_USERS[e.target.value.trim().toUpperCase()];
    if (matched) {
      setValue('role', matched.role);
    }
  };

  const onSubmit = (data) => {
    const key = data.username.trim().toUpperCase();
    const matched = DEMO_USERS[key];

    if (!matched || matched.password !== data.password) {
      setAuthError(t('errInvalidCredentials'));
      return;
    }

    setAuthError('');
    setDemoAdminUser({ username: matched.username, role: matched.role });
    reset();
    onSuccess?.();
    navigate('/admin/dashboard');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <p className="rounded border-l-4 border-[var(--color-gold)] bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-text)]">
        {t('demoBanner')}
      </p>

      <div>
        <label htmlFor="admin-role" className="mb-1 block text-sm font-semibold">
          {t('roleLabel')}
        </label>
        <Select id="admin-role" {...register('role')} aria-invalid={Boolean(errors.role)}>
          <option value="gramsevak">{t('roleGramsevak')}</option>
          <option value="clerk">{t('roleClerk')}</option>
          <option value="sarpanch">{t('roleSarpanch')}</option>
          <option value="superadmin">{t('roleSuperAdmin')}</option>
        </Select>
        {errors.role ? (
          <p role="alert" className="mt-1 text-xs font-semibold text-[var(--color-danger)]">
            {t(errors.role.message)}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="admin-username" className="mb-1 block text-sm font-semibold">
          {t('usernameLabel')}
        </label>
        <Input
          id="admin-username"
          autoComplete="username"
          placeholder={t('usernamePlaceholder')}
          {...usernameField}
          onChange={handleUsernameChange}
          aria-invalid={Boolean(errors.username)}
        />
        {errors.username ? (
          <p role="alert" className="mt-1 text-xs font-semibold text-[var(--color-danger)]">
            {t(errors.username.message)}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="admin-password" className="mb-1 block text-sm font-semibold">
          {t('passwordLabel')}
        </label>
        <Input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          {...register('password')}
          onChange={(e) => {
            register('password').onChange(e);
            setAuthError('');
          }}
          aria-invalid={Boolean(errors.password)}
        />
        {errors.password ? (
          <p role="alert" className="mt-1 text-xs font-semibold text-[var(--color-danger)]">
            {t(errors.password.message)}
          </p>
        ) : null}
      </div>

      {authError ? (
        <p role="alert" className="rounded bg-red-50 px-3 py-2 text-xs font-semibold text-[var(--color-danger)]">
          {authError}
        </p>
      ) : null}

      <Button type="submit" variant="accent" className="w-full">
        {t('loginButton')}
      </Button>
    </form>
  );
}
