import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLogin } from '../../api/auth';
import { Satellite, Loader2 } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const loginSchema = z.object({
  username: z.string().min(1, 'Usuário é obrigatório'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

type LoginForm = z.infer<typeof loginSchema>;

export const AuthPage = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const navigate = useNavigate();
  const login = useLogin();
  const addToast = useUIStore((state) => state.addToast);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      await login.mutateAsync(data);
      addToast({
        type: 'success',
        message: 'Login realizado com sucesso!',
      });
      navigate('/');
    } catch (error) {
      addToast({
        type: 'error',
        message: 'Erro ao fazer login. Verifique suas credenciais.',
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-dark p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center shadow-lg">
              <Satellite size={28} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold">COSMOS</h1>
          </div>
          <p className="text-gray-400">Sistema de Monitoramento de Satélites</p>
        </div>

        {/* Form */}
        <div className="card p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">
            {mode === 'login' ? 'Entrar' : 'Cadastrar'}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Username */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium mb-2">
                Usuário
              </label>
              <input
                id="username"
                type="text"
                {...register('username')}
                className="input"
                placeholder="Digite seu usuário"
                autoComplete="username"
              />
              {errors.username && (
                <p className="text-danger text-sm mt-1">{errors.username.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Senha
              </label>
              <input
                id="password"
                type="password"
                {...register('password')}
                className="input"
                placeholder="Digite sua senha"
                autoComplete="current-password"
              />
              {errors.password && (
                <p className="text-danger text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={login.isPending}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {login.isPending && <Loader2 className="animate-spin" size={18} />}
              {mode === 'login' ? 'Entrar' : 'Cadastrar'}
            </button>
          </form>

          {/* Toggle mode */}
          <div className="mt-6 text-center">
            <button
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
            >
              {mode === 'login'
                ? 'Não tem uma conta? Cadastre-se'
                : 'Já tem uma conta? Entrar'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-8">
          © 2025 COSMOS. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
};
