import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '@/features/auth/components/AuthLayout';
import AuthAlert from '@/features/auth/components/AuthAlert';
import PasswordField from '@/features/auth/components/PasswordField';
import GoogleIcon from '@/shared/components/branding/GoogleIcon';
import { useAuth } from '@/features/auth/context/AuthContext';
import { getSafeReturnTo } from '@/features/auth/lib/authRedirect';
import AuthNotice from './AuthNotice';

export default function LoginPage() {
  const { signIn, signInWithGoogle, isSupabaseConfigured } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '', remember: true }); const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value });
  async function submit(event) { event.preventDefault(); if (!isSupabaseConfigured) return; setLoading(true); setError(''); const { error: authError } = await signIn(form); setLoading(false); if (authError) setError(authError.message === 'Invalid login credentials' ? 'Email hoặc mật khẩu chưa chính xác.' : authError.message); else navigate(getSafeReturnTo(location.search), { replace: true }); }
  async function google() { if (!isSupabaseConfigured) return; setLoading(true); const { error: authError } = await signInWithGoogle(); if (authError) { setError(authError.message); setLoading(false); } }
  return <AuthLayout title="Đăng nhập" subtitle="" rightAction={<p className="auth-switch">Chưa có tài khoản? <Link to="/register">Đăng ký</Link></p>} footer={<p className="legal-note">Đăng nhập nghĩa là bạn đồng ý với <a href="#terms">Điều khoản</a> và <a href="#privacy">Chính sách bảo mật</a>.</p>}><form className="auth-form" onSubmit={submit}>{!isSupabaseConfigured && <AuthNotice />}<AuthAlert>{error}</AuthAlert><label className="field-label">Email<input type="email" name="email" autoComplete="email" placeholder="ban@email.com" value={form.email} onChange={update} required /></label><PasswordField name="password" autoComplete="current-password" placeholder="Nhập mật khẩu" value={form.password} onChange={update} required /><div className="form-options"><label className="check-label"><input type="checkbox" name="remember" checked={form.remember} onChange={update} /><span />Ghi nhớ đăng nhập</label><Link to="/forgot-password">Quên mật khẩu?</Link></div><button className="auth-submit" disabled={loading || !isSupabaseConfigured}>{loading ? 'Đang đăng nhập…' : 'Đăng nhập'}</button><div className="or-divider"><span>hoặc</span></div><button className="google-button" type="button" disabled={loading || !isSupabaseConfigured} onClick={google}><GoogleIcon />Tiếp tục với Google</button></form></AuthLayout>;
}
