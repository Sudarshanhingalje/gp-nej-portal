import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/button';
import { Input, Select } from '../../components/ui/input';
import { loginSchema } from './loginSchema';

export function LoginForm() {
  const { t } = useTranslation('admin');
  const [authError, setAuthError] = useState('');

  const {
    register,
    handleSubmit,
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
  };

  const onSubmit = () => {
    setAuthError(t('errInvalidCredentials'));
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
